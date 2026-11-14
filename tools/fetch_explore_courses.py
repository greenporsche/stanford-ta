"""Look up the atlas's courses in Explore Courses, Stanford's official public
catalogue, through its XML view. No dependencies beyond Python 3.

Usage:
    python3 tools/fetch_explore_courses.py [--current 20262027] [--oldest 20152016] [--delay 1.1]

For each coded, non-historical course in atlas/course-graph.json it searches the
current academic year first and, if the course is not in that year's catalogue,
steps back one year at a time to --oldest. It keeps the most recent record whose
subject + code match one of the course's codes exactly (a search hit is not enough:
searches also return cross-listed partners and courses that mention the code).

Raw responses are cached in .cache/explore-courses/<year>/ (git-ignored), so a
rerun only fetches what is missing. Requests are made one at a time, --delay
seconds apart. Writes src/local/explore-courses.json (git-ignored), which the map
loads if it exists.
"""
import argparse
import re
import datetime
import html
import json
import os
import pathlib
import threading
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parent.parent
CACHE = ROOT / ".cache" / "explore-courses"
VIEW = "xml-20200810"
SEARCH = "https://explorecourses.stanford.edu/search"
_slot_lock = threading.Lock()
_next_slot = 0.0  # earliest time the next request may start (shared by all threads)
_slow_delay = 0.0  # set after the first error: the run slows to at most 2 requests a second


def year_label(key):
    """'20242025' -> '2024–25'."""
    return f"{key[:4]}–{key[6:8]}"


def previous(key):
    a = int(key[:4]) - 1
    return f"{a}{a + 1}"


def fetch(code, year, delay):
    """Raw XML for a code search in one academic year, from the cache when present.

    Requests start at most one every `delay` seconds across all threads, so callers may
    run several lookups at once (to overlap the server's response time) without raising
    the request rate above 1/delay per second.
    """
    global _next_slot, _slow_delay
    path = CACHE / year / f"{urllib.parse.quote(code, safe='')}.xml"
    if path.exists():
        return path.read_bytes()
    url = SEARCH + "?" + urllib.parse.urlencode({"view": VIEW, "academicYear": year, "q": code})
    req = urllib.request.Request(url, headers={"User-Agent": "course-map-research/0.1"})
    for attempt in range(3):
        # Every attempt, retries included, takes its own slot in the shared rate limit.
        with _slot_lock:
            now = time.monotonic()
            start = max(now, _next_slot)
            _next_slot = start + max(delay, _slow_delay)
        if start > now:
            time.sleep(start - now)
        try:
            data = urllib.request.urlopen(req, timeout=30).read()
            ET.fromstring(data)  # only cache a complete, parseable response
            break
        except Exception:
            # Any error (busy, rate-limited, network): slow the whole run to at most
            # 2 requests a second from now on, then wait and retry.
            _slow_delay = max(_slow_delay, 0.5)
            if attempt == 2:
                raise
            time.sleep(5 * (attempt + 1))
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(f".{threading.get_ident()}.tmp")
    tmp.write_bytes(data)
    os.replace(tmp, path)  # atomic: a stopped run never leaves a half-written file
    return data


def to_json(el):
    """An XML element as JSON: text for a leaf, else a dict of children (lists when repeated)."""
    kids = list(el)
    if not kids:
        # The catalogue escapes some text twice (&amp;quot;), so one layer of entities
        # survives XML parsing; decode it so "&quot;" shows as a quotation mark.
        return html.unescape((el.text or "").strip())
    out = {}
    for k in kids:
        v = to_json(k)
        if k.tag in out:
            if not isinstance(out[k.tag], list):
                out[k.tag] = [out[k.tag]]
            out[k.tag].append(v)
        else:
            out[k.tag] = v
    return out


def lookup_order(node):
    """The node's own code first, then its other codes. The graph lists codes in sorted
    order, so without this a retired alias that still has a catalogue record (CS140 for
    CS212) would be matched instead of the course that is actually offered."""
    own = [c for c in node["codes"] if c == node["id"]]
    return own + [c for c in node["codes"] if c != node["id"]]


def same_title(a, b):
    """Titles equal once case, punctuation and parentheticals (cross-listings,
    "formerly ...") are ignored."""
    norm = lambda t: " ".join(re.sub(r"[^a-z0-9]+", " ", re.sub(r"\([^)]*\)", "", html.unescape(t or "").lower())).split())
    return norm(a) == norm(b)


def match_in_year(node, year, delay):
    """The node's catalogue record for one year, or None. Every code is searched and
    the candidates ranked: a title matching the atlas entry first (a reused number can
    belong to another course: CS212 was Computer Architecture in 2005-06); among
    those, a record with scheduled terms (a cross-listed course is sometimes scheduled
    under only one code: ENGR319 under AA289 in 2022-24; a retired alias can keep an
    empty record: CS140 for CS212); then lookup_order. Being scheduled never outranks
    the code order on its own: an alias with another title may be another course
    (MS&E315 was Numerical Optimization in 2005-06, not CME310's course)."""
    codes, best = set(node["codes"]), None
    for i, code in enumerate(lookup_order(node)):
        c = exact(fetch(code, year, delay), codes, prefer=code)
        if c is None:
            continue
        titled = same_title(c.findtext("title"), node.get("title"))
        rank = (titled, titled and any(t.text for t in c.iter("term")), -i)
        if best is None or rank > best[0]:
            best = (rank, c)
    return best[1] if best else None


def exact(xml_bytes, codes, prefer=None):
    """The record in a search response whose subject + code is one of `codes`,
    preferring the record for `prefer` (the code searched for) when the response
    holds several (a CS152 search lists COMM122 first)."""
    root = ET.fromstring(xml_bytes)
    hits = [c for c in root.iter("course") if (c.findtext("subject") or "") + (c.findtext("code") or "") in codes]
    own = [c for c in hits if (c.findtext("subject") or "") + (c.findtext("code") or "") == prefer]
    return (own or hits or [None])[0]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--current", default="20262027")
    ap.add_argument("--oldest", default="20152016")
    ap.add_argument("--delay", type=float, default=1.1)
    args = ap.parse_args()

    graph = json.loads((ROOT / "atlas" / "course-graph.json").read_text())
    todo = [n for n in graph["nodes"] if n["codes"] and not n.get("historical")]
    years = [args.current]
    while years[-1] != args.oldest:
        years.append(previous(years[-1]))

    courses, missing = {}, []
    for i, n in enumerate(todo, 1):
        found = None
        for year in years:
            c = match_in_year(n, year, args.delay)
            if c is not None:
                found = (year, c)
                break
        if found:
            year, c = found
            terms = sorted({t.text for t in c.iter("term") if t.text})
            courses[n["id"]] = {
                "catalogue_year": year_label(year),
                "current": year == args.current,
                "scheduled_terms": terms,
                "matched_code": (c.findtext("subject") or "") + (c.findtext("code") or ""),
                "record": to_json(c),
            }
        else:
            missing.append(n["id"])
        if i % 25 == 0 or i == len(todo):
            print(f"{i}/{len(todo)} looked up; {len(courses)} found", flush=True)

    out = {
        "source": {
            "name": "Explore Courses (Stanford's official course catalogue)",
            "url": "https://explorecourses.stanford.edu/",
            "view": VIEW,
            "fetched": datetime.date.today().isoformat(),
            "years_checked": [year_label(y) for y in years],
        },
        "courses": courses,
        "not_found": missing,
    }
    dest = ROOT / "src" / "local" / "explore-courses.json"
    dest.parent.mkdir(exist_ok=True)
    dest.write_text(json.dumps(out, ensure_ascii=False))
    current = sum(1 for v in courses.values() if v["current"])
    print(f"done: {len(courses)} of {len(todo)} found ({current} in {year_label(args.current)}, "
          f"{len(courses) - current} from earlier years), {len(missing)} not found back to {year_label(args.oldest)}; "
          f"wrote {dest.relative_to(ROOT)} ({dest.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
