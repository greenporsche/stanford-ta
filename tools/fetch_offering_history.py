"""Build each atlas course's offering history from Explore Courses, Stanford's
official catalogue: for every academic year from --current back to --oldest, was
the course in that year's catalogue, and which terms was it scheduled in?

Usage:
    python3 tools/fetch_offering_history.py [--current 20262027] [--oldest 20052006] [--delay 0.5] [--workers 2]

Uses the same cache as fetch_explore_courses.py (.cache/explore-courses/<year>/,
git-ignored), so a rerun only fetches what is missing. --workers lookups run at once
to overlap the server's response time, but requests never start more often than one
per --delay seconds in total (at most 2 a second by default). For each course and year it searches the course's own code first, then its
other codes, and keeps the first record with scheduled terms (see match_in_year).
A year's scheduled terms and teachers are then taken over all of the course's codes whose
record has the same title (see same_course); a term whose every section the catalogue
marks as cancelled is listed under "cancelled" instead. Enrolment per term is the students in the term's primary sections, added up over the
course's cross-listed codes (see enrolment()).

Being listed in a catalogue is not the same as being offered: "scheduled" holds
only the terms with class sections in that year. The search covers --oldest to
--current only; a first record in the range is not proof of when a course began.

Writes src/local/offering-history.json (git-ignored), which the map loads if it
exists.
"""
import argparse
import concurrent.futures
import datetime
import html
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import fetch_explore_courses as ec  # noqa: E402  (shared fetch, cache and matching)

ROOT = ec.ROOT


def teaching_by_term(course):
    """{'Winter': ['Emily Fox'], ...}: the lead instructors (role PI) of each term's
    sections, or anyone listed if a term names no lead; teaching assistants are left out."""
    out = {}
    for sec in course.iter("section"):
        term = (sec.findtext("term") or "").split(" ", 1)[-1]
        if not term:
            continue
        people = [(i.findtext("role") or "", html.unescape(f"{i.findtext('firstName') or ''} {i.findtext('lastName') or ''}".strip()))
                  for i in sec.iter("instructor")]
        leads = [n for r, n in people if r == "PI" and n] or [n for r, n in people if r != "TA" and n]
        names = out.setdefault(term, [])
        for n in leads:
            if n not in names:
                names.append(n)
    return {t: n for t, n in out.items() if n}


def primary_enrolment(course):
    """{'Autumn': 374, ...}: students enrolled in each term's primary sections. Sections are
    summed per component (two lecture sections add up) and the largest component is taken,
    so discussion or lab sections, which the same students also join, are not counted twice."""
    by_term = {}
    for sec in course.iter("section"):
        term = (sec.findtext("term") or "").split(" ", 1)[-1]
        n = sec.findtext("numEnrolled")
        if not term or n is None or not n.strip().isdigit():
            continue
        comp = by_term.setdefault(term, {})
        key = sec.findtext("component") or ""
        comp[key] = comp.get(key, 0) + int(n)
    return {t: max(c.values()) for t, c in by_term.items()}


def same_course(n, found, year, delay):
    """[(code, record)]: the course's record under each of its codes in one year, own code
    first. Another code's record belongs to the same course only if its title matches the
    matched record's, since a code can belong to a different course in some years."""
    out = []
    for code in ec.lookup_order(n):
        c = ec.exact(ec.fetch(code, year, delay), {code}, prefer=code)
        if c is not None and ec.same_title(c.findtext("title"), found.findtext("title")):
            out.append((code, c))
    return out


CANCELLED = "this class section has been cancelled"


def season(term_text):
    return term_text.split(" ", 1)[1]  # '2024-2025 Winter' -> 'Winter'


def enrolment(records):
    """Each term's enrolment for the course in one year, added up over its codes: a
    cross-listed course keeps separate counts under each code (CS229 and STATS229).
    Returns {term: {"enrolled": total, "by_code": {code: count}}}."""
    out = {}
    for code, c in records:
        for term, k in primary_enrolment(c).items():
            e = out.setdefault(term, {"enrolled": 0, "by_code": {}})
            e["enrolled"] += k
            e["by_code"][code] = k
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--current", default="20262027")
    ap.add_argument("--oldest", default="20052006")
    ap.add_argument("--delay", type=float, default=0.5)
    ap.add_argument("--workers", type=int, default=2)
    args = ap.parse_args()

    graph = json.loads((ROOT / "atlas" / "course-graph.json").read_text())
    todo = [n for n in graph["nodes"] if n["codes"] and not n.get("historical")]
    years = [args.current]
    while years[-1] != args.oldest:
        years.append(ec.previous(years[-1]))

    def course_history(n):
        per_year = {}
        for year in years:
            found = ec.match_in_year(n, year, args.delay)
            if found is None:
                continue  # not in that year's catalogue
            records = same_course(n, found, year, args.delay)
            # A cross-listed course is sometimes scheduled under only one of its codes in a
            # term (MATH114 in Winter 2013-14), so a year's terms and teachers are the union
            # over its codes, the matched record's teachers first. Terms are kept as the
            # catalogue lists them, with no judgement from a 0 count; a term whose every
            # section carries the catalogue's cancellation note is listed as cancelled.
            teaching, status = {}, {}
            for c in [found] + [c for _, c in records]:
                for term, names in teaching_by_term(c).items():
                    teaching.setdefault(term, names)
                for sec in c.iter("section"):
                    tt = sec.findtext("term") or ""
                    if " " in tt:
                        status.setdefault(season(tt), []).append(CANCELLED in (sec.findtext("notes") or "").lower())
                for tt in c.iter("term"):
                    if tt.text and " " in tt.text:
                        status.setdefault(season(tt.text), [])
            cancelled = sorted(term for term, flags in status.items() if flags and all(flags))
            terms = sorted(term for term in status if term not in cancelled)
            enrolled = enrolment(records)
            per_year[ec.year_label(year)] = {
                "code": (found.findtext("subject") or "") + (found.findtext("code") or ""),
                "title": html.unescape(found.findtext("title") or ""),  # the name it had that year
                "scheduled": terms,
                "cancelled": cancelled,  # every section carried the cancellation note
                "teaching": teaching,
                "enrolment": enrolled,  # git-ignored output only
            }
        return n["id"], per_year

    history = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        for i, (nid, per_year) in enumerate(pool.map(course_history, todo), 1):
            history[nid] = per_year
            if i % 10 == 0 or i == len(todo):
                print(f"{i}/{len(todo)} courses", flush=True)

    out = {
        "source": {
            "name": "Explore Courses (Stanford's official course catalogue)",
            "url": "https://explorecourses.stanford.edu/",
            "fetched": datetime.date.today().isoformat(),
            "years_checked": [ec.year_label(y) for y in years],
        },
        "courses": history,
    }
    dest = ROOT / "src" / "local" / "offering-history.json"
    dest.parent.mkdir(exist_ok=True)
    dest.write_text(json.dumps(out, ensure_ascii=False))
    with_any = sum(1 for v in history.values() if any(y["scheduled"] for y in v.values()))
    print(f"done: {len(history)} courses, {with_any} with at least one scheduled offering in "
          f"{ec.year_label(args.oldest)}–{ec.year_label(args.current)}; wrote {dest.relative_to(ROOT)} "
          f"({dest.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
