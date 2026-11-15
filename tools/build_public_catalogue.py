"""Build the public catalogue facts the site ships, from the git-ignored local data.

Usage:
    python3 tools/build_public_catalogue.py

Reads src/local/explore-courses.json, offering-history.json and families.json (written by
fetch_explore_courses.py, fetch_offering_history.py and build_families.py) and writes
trimmed copies to src/catalogue/ (committed), which the public site loads:

    courses.json   per course: catalogue year, scheduled terms, title, units, level, and
                   each section's term and lead teachers (no teaching assistants)
    history.json   per course and year: code, title, scheduled and cancelled terms, teachers
    related.json   course numbers sharing a stem: code, title, when last listed and scheduled

Only facts are kept. Left out on purpose: Stanford's written descriptions and learning
objectives, notes, staff IDs, class IDs, rooms and times, enrolment and waitlist counts.
Each file is built from an allow-list, so a new field in the local data stays out until it
is added here.

Also withheld: a year (or this year's record) that the matcher took from another of the
course's codes when its title differs from the atlas entry's (MATH226 would otherwise show
CME306's teachers, CS338 another department's MS&E338). Without a confirmed rename such a
record may be a different course, and a gap is better than another course's history. A
rename the atlas records as "(formerly ...)" counts as the same course.
"""
import json
import pathlib
import re
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import fetch_explore_courses as ec  # noqa: E402  (same_title)

ROOT = pathlib.Path(__file__).resolve().parent.parent
LOCAL = ROOT / "src" / "local"
OUT = ROOT / "src" / "catalogue"


def as_list(v):
    return v if isinstance(v, list) else [] if v is None else [v]


def source(src, *keys):
    return {k: src[k] for k in ("name", "url", "fetched", "built", "years_checked", *keys) if k in src}


CANCELLED = "this class section has been cancelled"


def cancelled(s):
    return CANCELLED in (s.get("notes") or "").lower()


def section(s):
    people = []
    for sch in as_list((s.get("schedules") or {}).get("schedule")):
        for i in as_list((sch.get("instructors") or {}).get("instructor")):
            if i.get("role") == "TA":
                continue  # teaching assistants are students: not published
            people.append({k: i.get(k, "") for k in ("firstName", "lastName", "role")})
    return {"term": s.get("term", ""), "component": s.get("component", ""),
            "schedules": {"schedule": [{"instructors": {"instructor": people}}]}}


def record(r):
    return {
        "year": r.get("year", ""), "subject": r.get("subject", ""), "code": r.get("code", ""),
        "title": r.get("title", ""), "unitsMin": r.get("unitsMin", ""), "unitsMax": r.get("unitsMax", ""),
        "administrativeInformation": {"academicCareer": (r.get("administrativeInformation") or {}).get("academicCareer", "")},
        # Cancelled sections are left out, so their teachers are not shown as teaching that term.
        "sections": {"section": [section(s) for s in as_list((r.get("sections") or {}).get("section")) if not cancelled(s)]},
    }


def live_terms(c):
    """The record's scheduled terms, without a term whose every section is cancelled (as in
    the offering history)."""
    secs = as_list((c["record"].get("sections") or {}).get("section"))
    return [t for t in c["scheduled_terms"] if not all(cancelled(s) for s in secs if s.get("term") == t) or not any(s.get("term") == t for s in secs)]


def reference_titles(node, history):
    """The atlas entry's title and its recorded former names; for a course with no atlas
    title, its own code's newest catalogue title."""
    if node.get("title"):
        return [node["title"], *re.findall(r"\(formerly ([^)]*)\)", node["title"])]
    own = [v["title"] for y, v in sorted(history.items(), reverse=True) if v["code"] == node["id"]]
    return own[:1]


def same_course(node, code, title, refs):
    return code == node["id"] or any(ec.same_title(title, r) for r in refs)


def main():
    graph = {n["id"]: n for n in json.loads((ROOT / "atlas" / "course-graph.json").read_text())["nodes"]}
    cat = json.loads((LOCAL / "explore-courses.json").read_text())
    hist = json.loads((LOCAL / "offering-history.json").read_text())
    fam = json.loads((LOCAL / "families.json").read_text())

    refs = {cid: reference_titles(graph[cid], hist["courses"].get(cid, {})) for cid in graph}
    withheld = []
    kept, unconfirmed = {}, []
    for cid, c in cat["courses"].items():
        if same_course(graph[cid], c["matched_code"], c["record"].get("title"), refs[cid]):
            kept[cid] = {k: c[k] for k in ("catalogue_year", "current", "matched_code")} | {"scheduled_terms": live_terms(c), "record": record(c["record"])}
        else:
            unconfirmed.append(cid)
            withheld.append(f"{cid} {c['catalogue_year']} record: {c['matched_code']} {c['record'].get('title')!r}")
    courses = {"source": source(cat["source"]), "courses": kept, "not_found": cat.get("not_found", []),
               "unconfirmed": unconfirmed}  # found, but only under another code with another title
    years_kept = {}
    for cid, years in hist["courses"].items():
        years_kept[cid] = {}
        for y, v in years.items():
            if same_course(graph[cid], v["code"], v["title"], refs[cid]):
                years_kept[cid][y] = {k: v[k] for k in ("code", "title", "scheduled", "cancelled", "teaching") if k in v}
            else:
                withheld.append(f"{cid} {y}: {v['code']} {v['title']!r}")
    history = {"source": source(hist["source"]), "courses": years_kept}
    related = {
        "source": source(fam["source"], "complete"),
        "families": {stem: [{k: m[k] for k in ("code", "title", "last_listed", "last_listed_key", "last_scheduled") if k in m} for m in members]
                     for stem, members in fam["families"].items()},
    }
    OUT.mkdir(exist_ok=True)
    for name, data in (("courses", courses), ("history", history), ("related", related)):
        dest = OUT / f"{name}.json"
        dest.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")))
        print(f"wrote {dest.relative_to(ROOT)} ({dest.stat().st_size // 1024} KB)")
    print(f"withheld {len(withheld)} records taken from another code under a different title "
          f"({len({w.split()[0] for w in withheld})} courses):")
    for w in withheld:
        print("  " + w)


if __name__ == "__main__":
    main()
