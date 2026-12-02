// Course details from Explore Courses, Stanford's official catalogue.
//   src/catalogue/  committed public facts, built by tools/build_public_catalogue.py: titles,
//                   units, level, scheduled and cancelled terms, lead teachers, related course
//                   numbers. No written descriptions, staff IDs, enrolment or evaluations.
//   src/local/      the full git-ignored records (fetch_explore_courses.py and friends), used
//                   instead in the development server when present: they add descriptions,
//                   learning objectives and enrolment for the developer's own copy.
// Each loads on first use as its own chunk.
import { useEffect, useState } from 'react'

const PUBLIC = import.meta.glob('./catalogue/*.json', { import: 'default' })
let loadCatalogue = PUBLIC['./catalogue/courses.json'] || null
let loadFamilies = PUBLIC['./catalogue/related.json'] || null
let loadHistory = PUBLIC['./catalogue/history.json'] || null
let local = false
if (import.meta.env.DEV) {
  const full = import.meta.glob('./local/explore-courses.json', { import: 'default' })['./local/explore-courses.json']
  if (full) {
    local = true
    loadCatalogue = full
    loadFamilies = import.meta.glob('./local/families.json', { import: 'default' })['./local/families.json'] || loadFamilies
    loadHistory = import.meta.glob('./local/offering-history.json', { import: 'default' })['./local/offering-history.json'] || loadHistory
  }
}

const cache = new Map()
function useLoaded(key, load) {
  const [data, setData] = useState(() => cache.get(key) || null)
  useEffect(() => {
    if (data || !load) return
    let live = true
    load().then((d) => {
      cache.set(key, d)
      if (live) setData(d)
    })
    return () => { live = false }
  }, [key, load, data])
  return data
}

export const catalogueAvailable = Boolean(loadCatalogue)
// True when the full local records are in use (development only): descriptions, enrolment.
export const catalogueIsLocal = local

// null while loading or when not fetched; else { source, courses, not_found }.
export const useExploreCourses = () => useLoaded('catalogue', loadCatalogue)

// null while loading or when not built; else { source, families: { CS229: [members] } }.
export const useFamilies = () => useLoaded('families', loadFamilies)

// null while loading or until the history fetch has written its file.
export const useOfferingHistory = () => useLoaded('history', loadHistory)


// First day of instruction for each term (month index, day), from Stanford's published
// academic calendar for 2026–27: Autumn Sep 22, Winter Jan 4, Spring Mar 29, Summer Jun 21.
// Other years use the same days; they fall within a few days of these, and only the current
// year's terms are close enough to today for the difference to matter. Add a year's published
// dates here when its catalogue becomes current. Future terms are not counted as offerings.
const TERM_START_BY_YEAR = {
  2026: { Autumn: [8, 22], Winter: [0, 4], Spring: [2, 29], Summer: [5, 21] },
}
const TERM_START = TERM_START_BY_YEAR[2026]
const termStart = (academicYear, term) => (TERM_START_BY_YEAR[academicYear] || TERM_START)[term]

// The latest calendar year in which a course was actually offered: a scheduled, not cancelled
// term that has started by `now` (Autumn of 2025–26 is 2025; its Winter, Spring and Summer
// are 2026). `years` is one course's offering history; null when no such term exists.
export function lastOfferedYear(years, now = new Date()) {
  const ys = offeredYears(years, now)
  return ys.length ? Math.max(...ys) : null
}

// The earliest such year: when the course was first taught, as far as the records go
// (they start in 2005–06, and a reused or renamed number can mislead).
// Walks back from the latest offering and stops where a reused number shows: a gap of three
// or more years with a different title (CS336 was a matrix computation course in 2006; today's
// CS336 starts in 2024). A rename without a gap (STATS202, CS145) keeps the course's history.
export function firstOfferedYear(years, now = new Date()) {
  const recs = Object.keys(years || {}).sort().reverse()
    .map((ay) => ({ start: Number(ay.slice(0, 4)), rec: years[ay], ys: offeredYears({ [ay]: years[ay] }, now) }))
    .filter((r) => r.ys.length)
  if (!recs.length) return null
  const current = sameTitle(recs[0].rec.title)
  let first = Math.min(...recs[0].ys)
  let prev = recs[0].start
  for (const r of recs.slice(1)) {
    if (prev - r.start >= 3 && sameTitle(r.rec.title) !== current) break
    first = Math.min(first, ...r.ys)
    prev = r.start
  }
  return first
}
// "Machine Learning (STATS 229)" and "Machine learning" compare equal.
const sameTitle = (t) => (t || '').replace(/\([^)]*\)/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

function offeredYears(years, now, keep = () => true) {
  const out = []
  for (const [ay, rec] of Object.entries(years || {})) {
    const m = /^(\d{4})/.exec(ay)
    if (!m || !keep(rec)) continue
    for (const t of rec.scheduled || []) {
      if ((rec.cancelled || []).includes(t) || !TERM_START[t]) continue
      const y = t === 'Autumn' ? Number(m[1]) : Number(m[1]) + 1
      if (new Date(y, ...termStart(Number(m[1]), t)) <= now) out.push(y)
    }
  }
  return out
}

// '2026-2027 Spring' -> 'Spring 2027'; autumn belongs to the first calendar year.
export function termLabel(t) {
  const m = /^(\d{4})-(\d{4}) (\w+)$/.exec(t || '')
  if (!m) return t
  return `${m[3]} ${m[3] === 'Autumn' ? m[1] : m[2]}`
}

// Every non-empty string inside a value, in order (for nested catalogue fields).
export function strings(v) {
  if (v == null) return []
  if (typeof v === 'string') return v.trim() ? [v.trim()] : []
  if (Array.isArray(v)) return v.flatMap(strings)
  if (typeof v === 'object') return Object.values(v).flatMap(strings)
  return [String(v)]
}

// Who teaches the course in each term of a catalogue record: the lead instructors (role PI)
// of that term's sections, else anyone listed; teaching assistants are left out.
// Terms within one calendar year, for labels like 'Spring 2026' and 'Autumn 2026'
// (autumn comes last in its calendar year, though first in its academic year).
const TERM_ORDER = { Winter: 0, Spring: 1, Summer: 2, Autumn: 3 }
export function teachingByTerm(record) {
  const byTerm = new Map()
  const sections = [record?.sections?.section].flat().filter(Boolean)
  for (const sec of sections) {
    const term = termLabel(sec.term)
    if (!term) continue
    const people = [sec.schedules?.schedule].flat().filter(Boolean)
      .flatMap((s) => [s.instructors?.instructor].flat().filter(Boolean))
      .map((i) => ({ role: i.role, name: `${i.firstName || ''} ${i.lastName || ''}`.trim() }))
      .filter((i) => i.name)
    const leads = people.filter((i) => i.role === 'PI')
    const chosen = (leads.length ? leads : people.filter((i) => i.role !== 'TA')).map((i) => i.name)
    if (!byTerm.has(term)) byTerm.set(term, [])
    for (const nm of chosen) if (!byTerm.get(term).includes(nm)) byTerm.get(term).push(nm)
  }
  const key = (t) => { const [season, year] = t.split(' '); return Number(year) * 10 + (TERM_ORDER[season] ?? 9) }
  return [...byTerm].filter(([, names]) => names.length).sort((a, b) => key(a[0]) - key(b[0]))
}


// Every lead instructor a course has, with the latest term we know they taught it:
// from this year's catalogue record and, when the offering history exists, from every
// year it records. Returns Map(name -> 'Winter 2027').
export function teachersOf(id, explore, history) {
  const latest = new Map()
  const seen = (name, term) => {
    const key = (t) => { const [season, year] = t.split(' '); return Number(year) * 10 + (TERM_ORDER[season] ?? 9) }
    if (!latest.has(name) || key(term) > key(latest.get(name))) latest.set(name, term)
  }
  for (const [term, people] of teachingByTerm(explore?.courses[id]?.record)) people.forEach((n) => seen(n, term))
  for (const [yearLabel, year] of Object.entries(history?.courses[id] || {})) {
    const [first, second] = yearLabel.split('–') // '2024–25'
    for (const [season, people] of Object.entries(year.teaching || {})) {
      const calYear = season === 'Autumn' ? first : `${first.slice(0, 2)}${second}`
      people.forEach((n) => seen(n, `${season} ${calYear}`))
    }
  }
  return latest
}
