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
