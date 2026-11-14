"""Build "Related course numbers": for every course number the atlas uses (department
+ number, e.g. CS229), every course in Explore Courses that shares it (CS229B, CS229M,
CS229S, ...), with the latest year it was listed and its latest scheduled term.

Usage:
    python3 tools/build_families.py

Reads only the cached Explore Courses responses (.cache/explore-courses/<year>/,
written by fetch_explore_courses.py and fetch_offering_history.py): a search for one
code also returns the other courses with that number, so no new requests are made.
The years covered are the years present in the cache; rerun after a fetch to update.

Writes src/local/families.json (git-ignored), which the map loads if it exists.
"""
import collections
import datetime
import html
import json
import pathlib
import re
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parent.parent
CACHE = ROOT / ".cache" / "explore-courses"
CODE = re.compile(r"^([A-Z&]+)(\d+)([A-Z]*)$")
TERM_ORDER = {"Autumn": 0, "Winter": 1, "Spring": 2, "Summer": 3}


def base(code):
    m = CODE.match(code)
    return m.group(1) + m.group(2) if m else None


def year_label(key):
    return f"{key[:4]}–{key[6:8]}"


def main():
    graph = json.loads((ROOT / "atlas" / "course-graph.json").read_text())
    nodes = [n for n in graph["nodes"] if n["codes"] and not n.get("historical")]
    wanted = {base(c) for n in nodes for c in n["codes"]} - {None}
    years = sorted(p.name for p in CACHE.iterdir() if p.is_dir()) if CACHE.exists() else []

    # family base -> code -> {title, years listed, (year, term) scheduled}
    members = collections.defaultdict(dict)
    for year in years:
        for f in (CACHE / year).glob("*.xml"):
            try:
                root = ET.fromstring(f.read_bytes())
            except ET.ParseError:
                continue
            for c in root.iter("course"):
                code = (c.findtext("subject") or "") + (c.findtext("code") or "")
                b = base(code)
                if b not in wanted:
                    continue
                m = members[b].setdefault(code, {"title": "", "listed": set(), "scheduled": set()})
                if year >= max(m["listed"], default=""):
                    m["title"] = html.unescape(c.findtext("title") or "") or m["title"]
                m["listed"].add(year)
                for t in c.iter("term"):
                    if t.text and " " in t.text:
                        m["scheduled"].add((year, t.text.split(" ", 1)[1]))

    families = {}
    for b, codes in members.items():
        if len(codes) < 2:
            continue
        out = []
        for code, m in codes.items():
            last_listed = max(m["listed"])
            last_sched = max(m["scheduled"], key=lambda yt: (yt[0], TERM_ORDER.get(yt[1], 9)), default=None)
            out.append({
                "code": code,
                "title": m["title"],
                "last_listed": year_label(last_listed),
                "last_listed_key": last_listed,  # e.g. '20152016', for a link to that year's record
                # 'Spring' in 2026-27 -> 'Spring 2027' (autumn belongs to the first calendar year)
                "last_scheduled": (f"{last_sched[1]} {last_sched[0][:4] if last_sched[1] == 'Autumn' else last_sched[0][4:]}"
                                   if last_sched else None),
            })
        families[b] = sorted(out, key=lambda x: (len(x["code"]), x["code"]))

    # Claim a year range only once the offering-history fetch has finished (it writes its
    # file at the end); until then the cache holds only some years for some courses.
    complete = (ROOT / "src" / "local" / "offering-history.json").exists()
    result = {
        "source": {
            "name": "Explore Courses (Stanford's official course catalogue)",
            "built": datetime.date.today().isoformat(),
            "complete": complete,
            "years_checked": [year_label(y) for y in years] if complete else [],
        },
        "families": families,
    }
    dest = ROOT / "src" / "local" / "families.json"
    dest.parent.mkdir(exist_ok=True)
    dest.write_text(json.dumps(result, ensure_ascii=False))
    print(f"{len(families)} course numbers with 2+ courses, from {len(years)} cached years; "
          f"wrote {dest.relative_to(ROOT)} ({dest.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
