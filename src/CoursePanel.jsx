import { STREAMS, STREAM_COLOR, nodeById, idByCode, dependentEdges, streamOf, label } from './data.js'
import { Suspense, lazy, useEffect, useState } from 'react'
import { useExploreCourses, useFamilies, useOfferingHistory, catalogueAvailable, catalogueIsLocal, termLabel, strings, teachingByTerm } from './details.js'

// Local, git-ignored extras for the developer's own copy: src/local/LocalEvaluations.jsx
// (student-evaluation summaries) loads only under `npm run dev` and only if the file
// exists. Production builds and clean checkouts have no such code.
let loadLocalEvaluations = null
if (import.meta.env.DEV) {
  loadLocalEvaluations = import.meta.glob('./local/LocalEvaluations.jsx')['./local/LocalEvaluations.jsx'] || null
}
const LocalEvaluations = loadLocalEvaluations
  ? lazy(() => loadLocalEvaluations().then((m) => ({ default: m.LocalEvaluations })))
  : null

// Copies the full Explore Courses record, as formatted JSON, to the clipboard.
function CopyRecord({ record, label }) {
  const [state, setState] = useState(null) // null | 'ok' | 'failed'
  const copy = async () => {
    const text = JSON.stringify(record, null, 2)
    let ok = false
    try {
      await navigator.clipboard.writeText(text)
      ok = true
    } catch {
      // Older or restricted browsers: copy through a temporary text area, and believe
      // the result only if the browser says the copy happened.
      const t = document.createElement('textarea')
      t.value = text
      document.body.appendChild(t)
      t.select()
      try { ok = document.execCommand('copy') } catch { ok = false }
      t.remove()
    }
    setState(ok ? 'ok' : 'failed')
    setTimeout(() => setState(null), ok ? 1500 : 2500)
  }
  return (
    <button
      type="button"
      className={`copy-record${state === 'failed' ? ' failed' : ''}`}
      onClick={copy}
      aria-label={`Copy the full catalogue record (${label})`}
      title={`Copy the full catalogue record (${label}) as JSON`}
    >
      {state === 'ok' ? '✓ Copied' : state === 'failed' ? 'Copy failed, try again' : '📋'}
    </button>
  )
}

// "Related course numbers": other courses sharing this course's department + number
// (CS229 -> CS229B, CS229M, CS229S). Shown on top of the routes, not as prerequisites or
// equivalents. Cross-listed codes of one course count once; a member on the map opens it,
// one off the map links to its official catalogue page.
const numberBase = (code) => (/^([A-Z&]+\d+)/.exec(code) || [])[1]
function RelatedNumbers({ n, families, onSelect }) {
  if (!families) return null
  const own = new Set(n.codes)
  const groups = [...new Set(n.codes.map(numberBase).filter(Boolean))]
    .map((b) => [b, families.families[b] || []])
    .filter(([, members]) => members.some((m) => !own.has(m.code)))
  if (!groups.length) return null
  const years = families.source.years_checked
  return (
    <section>
      <h3>Related course numbers</h3>
      {groups.map(([b, members]) => {
        const seen = new Set()
        const chips = []
        for (const m of members) {
          const id = idByCode.get(m.code)
          if (own.has(m.code) || id === n.id) continue
          if (id) {
            if (seen.has(id)) continue
            seen.add(id)
            const t = nodeById.get(id)
            chips.push(
              <button key={m.code} className="code-link" style={{ '--stream': STREAM_COLOR[streamOf(id)] }} onClick={() => onSelect(id)} title={m.title}>
                <span className="chip-main">{m.code}</span>{' '}<span className="chip-step">{t.external ? 'outside' : t.step ? `step ${t.step}` : 'unplaced'}</span>
                <ChipName n={t} title={t.title || m.title} />
              </button>,
            )
          } else {
            const note = m.last_scheduled ? `latest recorded ${m.last_scheduled}` : `listed ${m.last_listed}, no class recorded`
            const yearParam = m.last_listed_key ? `&academicYear=${m.last_listed_key}` : ''
            chips.push(
              <a key={m.code} className="code-link off-map" href={`https://explorecourses.stanford.edu/search?q=${encodeURIComponent(m.code)}${yearParam}`} target="_blank" rel="noreferrer" title={`${m.title} (not on the map)`}>
                <span className="chip-main">{m.code}</span>{' '}<span className="chip-step chip-note">{note}</span>
                <ChipName title={m.title} />
              </a>,
            )
          }
        }
        return (
          <div key={b} className="family">
            {groups.length > 1 && <div className="req-label">{b}</div>}
            <div className="leads">{chips}</div>
          </div>
        )
      })}
      <p className="muted tiny">
        Courses sharing the number, from Explore Courses
        {families.source.complete && years.length
          ? ` (found by searching the ${years[0]} to ${years[years.length - 1]} catalogues for the courses on this map; other related numbers may exist)`
          : ' (found in the catalogue lookups made so far; history collection in progress)'}.
        Not prerequisites or equivalents. Greyed ones are not on the map; they open the official catalogue.
      </p>
    </section>
  )
}

// Lectures and materials: the first few, then "Show all". A bare URL as a link's text reads
// as its site and path ("cs229.stanford.edu"); a context that only repeats the title is dropped.
const MATERIALS_SHOWN = 4
function linkTitle(label) {
  if (!/^https?:\/\//.test(label || '')) return label
  try {
    const u = new URL(label)
    const path = u.pathname.replace(/\/$/, '')
    return u.hostname.replace(/^www\./, '') + (path && path !== '/' ? path : '')
  } catch {
    return label
  }
}
// The term or year a material belongs to, read from its label only ("Autumn 2018",
// "Winter21" -> "Winter 2021", "Summer'19", "(2023)"), shown as a chip. A label that is
// nothing but the term gets a plain title from where it points (videos or a course site).
const TERM_RE = /\b(Autumn|Fall|Winter|Spring|Summer)\s*[’']?\s*((?:19|20)\d{2}|\d{2})\b|\b((?:19|20)\d{2})\b/
function materialParts(l) {
  const raw = linkTitle(l.label).replace(/^\[+|\]+$/g, '').trim()
  const video = /youtube\.com|youtu\.be|bilibili\.com/.test(l.url)
  const m = /^https?:\/\//.test(l.label || '') ? null : raw.match(TERM_RE)
  let year = null
  if (m) year = m[1] ? `${m[1]} ${m[2].length === 2 ? `20${m[2]}` : m[2]}` : m[3]
  // Take the term out with any brackets it leaves empty ("Recordings of CS221 () on YouTube").
  const rest = m
    ? raw.replace(m[0], '').replace(/\(\s*\)|\[\s*\]/g, '').replace(/\s{2,}/g, ' ').replace(/^[\s(),·:-]+|[\s(),·:-]+$/g, '')
    : raw
  const title = rest || (video ? 'Lecture videos' : 'Course site')
  return { year, title, video }
}
// Materials in three labelled groups: full lecture playlists (newest first, each playlist once),
// the course site and materials (dated ones newest first, then the rest in note order), and
// single lectures (newest first). Stanford Online program pages are paid, so they go to Other
// links. Collapsed, the panel shows the newest playlist and the course site and materials.
const PAID_PROGRAM_RE = /online\.stanford\.edu\/programs\//
const yearOf = (y) => (y ? Number(y.match(/\d{4}/)[0]) : 0)
function groupMaterials(links) {
  const rows = links.map((l, i) => ({ l, i, ...materialParts(l) }))
  const byYear = (a, b) => yearOf(b.year) - yearOf(a.year) || a.i - b.i
  const playlistId = (u) => (u.match(/[?&]list=([\w-]+)/) || [])[1]
  const seen = new Set()
  const videos = rows.filter((r) => r.video && (playlistId(r.l.url) || !/watch\?v=/.test(r.l.url))).sort(byYear)
    .filter((r) => { const k = playlistId(r.l.url) || r.l.url; return seen.has(k) ? false : seen.add(k) })
  const singles = rows.filter((r) => r.video && /watch\?v=/.test(r.l.url) && !playlistId(r.l.url)).sort(byYear)
  // The current course site first: a dated course site from this year or last, else the first
  // site in note order (an old archive such as CS109's Winter 2021 does not qualify). Then
  // named materials (slides, assignments, notes; dated ones newest first), then other sites.
  const nonVideo = rows.filter((r) => !r.video)
  // A site is labelled "Course site…" or only by its address ("https://…", "github.com/…").
  const isSite = (r) => /^course site/i.test(r.title) || /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(r.l.label || '')
  const sites = nonVideo.filter(isSite)
  const thisYear = new Date().getFullYear()
  const current = [...sites].sort(byYear).find((r) => yearOf(r.year) >= thisYear - 1) || sites.find((r) => !r.year) || sites[0]
  const siteRank = (r) => (r === current ? 0 : isSite(r) ? 2 : 1)
  const site = nonVideo.sort((a, b) => siteRank(a) - siteRank(b) || (siteRank(a) === 1 ? byYear(a, b) : a.i - b.i))
  const groups = [
    { key: 'videos', label: 'Lecture videos', rows: videos },
    { key: 'site', label: 'Course site and materials', rows: site },
    { key: 'singles', label: 'Single lectures', rows: singles },
  ].filter((g) => g.rows.length)
  const firstFew = [...videos.slice(0, 1), ...site, ...videos.slice(1), ...singles].slice(0, MATERIALS_SHOWN)
  return { groups, firstFew: new Set(firstFew), total: videos.length + site.length + singles.length }
}
const programLabel = (l) => {
  const t = linkTitle(l.label)
  return /^[a-z0-9-]+$/.test(t) ? t.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()) : t
}
function linkContext(l, title) {
  const c = (l.context || '').trim()
  if (!c || c === l.label || c === l.url || c === title) return ''
  const rest = c.startsWith(l.label) ? c.slice(l.label.length) : c
  return rest.replace(/^[\s·:,;-]+/, '').replace(/[\s·:,;-]+$/, '')
}

// A catalogue link's hand-written note from the atlas. When the panel has the catalogue's own
// offering history, the note's offering remarks ("latest catalogue offering Winter 2022",
// "last offered Autumn 2025", "2026-27 terms: ...") are left out: the history is the checked
// source, and an older note can contradict it (CS229B). Other remarks are kept.
const OFFERING_REMARK = /\b(Autumn|Winter|Spring|Summer) \d{4}\b|offer|scheduled|terms:/i
function catalogueNote(context, haveHistory) {
  const text = (context || '').replace(/^Explore Courses catalogue - /, '')
  if (!haveHistory) return text
  return text.split(';').map((s) => s.trim()).filter((s) => s && !OFFERING_REMARK.test(s)).join('; ')
}

// Offering history: the terms a course was scheduled in each academic year checked in
// Explore Courses, with the lead instructors. Wording follows what the records show: a first
// record in the years checked is not when the course began, and past terms are not a promise.
const SEASONS = ['Autumn', 'Winter', 'Spring', 'Summer'] // academic-year order
const SEASON_SHORT = { Autumn: 'Aut', Winter: 'Win', Spring: 'Spr', Summer: 'Sum' }

// True while the element is at least `min` pixels wide (the panel can be resized, so
// some sections switch to a roomier layout when there is space).
const HISTORY_GRID_MIN = 520
// A callback ref, so it starts watching whenever the element appears (sections render
// only once their data has loaded).
function useWiderThan(min) {
  const [el, setEl] = useState(null)
  const [wide, setWide] = useState(false)
  useEffect(() => {
    if (!el) return
    const ro = new ResizeObserver(([e]) => setWide(e.contentRect.width >= min))
    ro.observe(el)
    return () => ro.disconnect()
  }, [el, min])
  return [wide, setEl]
}
const calendarTerm = (yearLabel, season) => {
  const [first, second] = yearLabel.split('–') // '2024–25'
  return `${season} ${season === 'Autumn' ? first : first.slice(0, 2) + second}`
}
const HISTORY_SHOWN = 6
// A course's name without its cross-listing suffix, e.g. 'Machine Learning (STATS 229)' -> 'Machine Learning'.
const CROSS_LIST = /\s*\((?:[A-Z&]+\s?\d+[A-Z]*(?:,\s*)?)+\)\s*$/
const plainTitle = (t) => (t || '').replace(CROSS_LIST, '').trim()
// For comparing names: ignore case, punctuation and '&' versus 'and'.
const sameName = (a, b) => {
  const k = (t) => plainTitle(t).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim()
  return k(a) === k(b)
}

// The latest recorded scheduled term and its teachers, for courses not on this year's schedule.
export function lastTaught(id, history) {
  const yrs = history?.courses[id]
  if (!yrs) return null
  for (const y of history.source.years_checked) {
    const v = yrs[y]
    if (!v?.scheduled?.length) continue
    const season = [...v.scheduled].sort((a, b) => SEASONS.indexOf(b) - SEASONS.indexOf(a))[0]
    return { term: calendarTerm(y, season), names: v.teaching?.[season] || [], current: y === history.source.years_checked[0] }
  }
  return null
}

function OfferingHistory({ id, history, currentTitle, codes }) {
  const [all, setAll] = useState(false)
  const [wide, sectionRef] = useWiderThan(HISTORY_GRID_MIN)
  const yrs = history?.courses[id]
  if (!yrs) return null
  const checked = history.source.years_checked // newest first
  const range = `${checked[checked.length - 1]} to ${checked[0]}`
  const offered = checked.filter((y) => yrs[y]?.scheduled?.length)
  if (!offered.length) {
    // Nothing held, but cancelled terms are still part of the record (PSYC248).
    const cancelled = checked.flatMap((y) => SEASONS.filter((t) => yrs[y]?.cancelled?.includes(t)).map((t) => calendarTerm(y, t)))
    return (
      <section>
        <h3>Offering history</h3>
        <p className="muted small">
          No scheduled class recorded in the Explore Courses catalogues for {range}
          {cancelled.length ? `; listed but cancelled: ${cancelled.join(', ')}.` : '.'}
        </p>
      </section>
    )
  }
  const oldest = offered[offered.length - 1]
  const firstSeason = [...yrs[oldest].scheduled].sort((a, b) => SEASONS.indexOf(a) - SEASONS.indexOf(b))[0]
  const latest = lastTaught(id, history)
  const termCount = offered.reduce((n, y) => n + yrs[y].scheduled.length, 0)
  const counts = {}
  for (const y of offered) for (const t of yrs[y].scheduled) counts[t] = (counts[t] || 0) + 1
  const frequent = Object.entries(counts).sort((a, b) => b[1] - a[1])
    .map(([t, n]) => `${t} (${n} ${n === 1 ? 'year' : 'years'})`).join(', ')
  // Rows: every year with a listed term, cancelled ones included (the summary above counts
  // only the terms that were not cancelled).
  const listed = checked.filter((y) => yrs[y]?.scheduled?.length || yrs[y]?.cancelled?.length)
  const termsOf = (v) => SEASONS.filter((t) => v.scheduled.includes(t) || v.cancelled?.includes(t))
  const rows = all ? listed : listed.slice(0, HISTORY_SHOWN)
  // The name a year was recorded under, when it differs from today's: shown with the summary
  // dates, because a reused course number may have been a different course then.
  const asRecorded = (v) => {
    const other = (v?.title && currentTitle && !sameName(v.title, currentTitle)) || (v?.code && !codes.includes(v.code))
    return other ? <em className="as-recorded">recorded as {v.code && !codes.includes(v.code) ? `${v.code} ` : ''}“{plainTitle(v.title)}”</em> : null
  }
  // Earlier names: label the newest year of each run of years that used the same older name.
  const renamed = {}
  for (let i = 0; i < offered.length; i++) {
    const v = yrs[offered[i]]
    const differs = (v.title && currentTitle && !sameName(v.title, currentTitle)) || (v.code && !codes.includes(v.code))
    if (!differs) continue
    const prev = i > 0 ? yrs[offered[i - 1]] : null
    const sameRun = prev && prev.code === v.code && prev.title && sameName(prev.title, v.title) && renamed[offered[i - 1]] !== undefined
    if (sameRun) {
      // extend the run started at the newest year
      let j = i - 1
      while (renamed[offered[j]] === null) j--
      renamed[offered[j]].oldest = offered[i]
      renamed[offered[i]] = null
    } else {
      renamed[offered[i]] = { title: plainTitle(v.title), code: codes.includes(v.code) ? null : v.code, newest: offered[i], oldest: offered[i] }
    }
  }
  const recordedAs = (y) => renamed[y] && (
    <div className="history-name">
      Recorded as {renamed[y].code ? <b>{renamed[y].code}</b> : null}{renamed[y].code ? ' ' : ''}“{renamed[y].title}”
      {renamed[y].oldest !== renamed[y].newest ? ` (${renamed[y].oldest} to ${renamed[y].newest})` : ''}
    </div>
  )
  // Students enrolled that term (all cross-listed codes together; the split is in the tooltip).
  // Shown as reported: a 0 is the catalogue's count, not a claim about whether enrolment is open.
  // No count in the record shows nothing.
  const enrolled = (y, t) => {
    if (yrs[y]?.cancelled?.includes(t)) return <span className="history-enrolled">cancelled</span>
    const e = yrs[y]?.enrolment?.[t]
    if (!e) return null
    const split = Object.entries(e.by_code).map(([c, n]) => `${c} ${n}`).join(' · ')
    const text = `${e.enrolled.toLocaleString('en-US')} enrolled`
    return <span className="history-enrolled" title={`Enrolment reported by Explore Courses: ${split}`}>{text}</span>
  }
  // Wide panel: one column per season, so each term's teachers line up down the years.
  const gridSeasons = SEASONS.filter((t) => rows.some((y) => termsOf(yrs[y]).includes(t)))
  return (
    <section ref={sectionRef}>
      <h3>Offering history</h3>
      <ul className="eval-breakdown eval-summary">
        <li>
          <span>First record<small className="row-note">for these codes, searched from {checked[checked.length - 1]}</small></span>
          <b>{calendarTerm(oldest, firstSeason)}</b>
          {asRecorded(yrs[oldest])}
        </li>
        <li>
          <span>Latest recorded</span>
          <b>{latest.term}</b>
          {asRecorded(yrs[offered[0]])}
        </li>
        <li><span>Scheduled</span><b>{termCount} {termCount === 1 ? 'term' : 'terms'} since {calendarTerm(oldest, firstSeason)}</b></li>
      </ul>
      <p className="small"><span className="muted">Most frequent terms in this history:</span> {frequent}</p>
      {wide ? (
        <table className="history-table history-grid">
          <thead>
            <tr>
              <th scope="col"><span className="visually-hidden">Year</span></th>
              {gridSeasons.map((t) => <th key={t} scope="col">{t}</th>)}
            </tr>
          </thead>
          {rows.map((y) => {
            const v = yrs[y]
            return (
              <tbody key={y}>
                <tr>
                  <th scope="row">{y}</th>
                  {gridSeasons.map((t) => (
                    <td key={t}>{termsOf(v).includes(t) && <>{v.teaching?.[t]?.join(', ') || '—'}{enrolled(y, t)}</>}</td>
                  ))}
                </tr>
                {renamed[y] && (
                  <tr className="history-name-row">
                    <th />
                    <td colSpan={gridSeasons.length}>{recordedAs(y)}</td>
                  </tr>
                )}
              </tbody>
            )
          })}
        </table>
      ) : (
      <table className="history-table">
        <tbody>
          {rows.map((y) => {
            const v = yrs[y]
            const terms = termsOf(v)
            return (
              <tr key={y}>
                <th>{y}</th>
                <td>
                  {recordedAs(y)}
                  {/* One line per term: the term, then who taught that term (— if none is listed). */}
                  {terms.map((t) => (
                    <div key={t} className="history-term">
                      <span className="meta-chip term">{SEASON_SHORT[t]}</span>
                      <span className="history-who">{v.teaching?.[t]?.join(', ') || '—'}{enrolled(y, t)}</span>
                    </div>
                  ))}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      )}
      {listed.length > HISTORY_SHOWN && (
        <button className="more" onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${listed.length} years`}</button>
      )}
      <p className="muted tiny">
        Recorded scheduled terms in the Explore Courses catalogues for {range}
        {Object.values(yrs).some((v) => v.enrolment)
          ? ", with the enrolment the catalogue reports for each term's main sections (its course codes added together; a total of enrolments, not of unique students)"
          : ''}. A term is marked cancelled when the catalogue lists every one of its sections as
        cancelled. A first record here is not
        necessarily when the course began, and past terms do not promise future ones.
      </p>
    </section>
  )
}

// Long "Leads to" lists open with this many courses and a "Show all" button.
const LEADS_SHOWN = 8

// Codes that appear inside an "any" (one of several options) group.
export function alternativeCodes(n) {
  const out = new Set()
  const walk = (e, inAny) => {
    if (!e) return
    if (typeof e === 'string') {
      if (inAny) out.add(idByCode.get(e) || e)
      return
    }
    if (e.any) e.any.forEach((x) => walk(x, true))
    if (e.all) e.all.forEach((x) => walk(x, inAny))
  }
  const p = n && n.prerequisites
  if (p) {
    walk(p.required, false)
    walk(p.recommended, false)
  }
  return out
}

function Code({ code, onSelect }) {
  const id = idByCode.get(code)
  const n = id && nodeById.get(id)
  if (!n) return <span className="code-text">{code} <i>(outside the map's routes)</i></span>
  if (n.external) {
    return (
      <button className="code-link outside" onClick={() => onSelect(id)} title="Outside these lists">
        <span className="chip-main">{code}</span>{' '}<span className="chip-step">outside the map's routes</span>
        <ChipName n={n} />
      </button>
    )
  }
  return (
    <button className="code-link" style={{ '--stream': STREAM_COLOR[streamOf(id)] }} onClick={() => onSelect(id)} title={stepTitle(n)}>
      <span className="chip-main">{code}</span><StepTag n={n} />
      <ChipName n={n} />
    </button>
  )
}

// The course's name, small under its code in a chip: the atlas title, else the official
// catalogue title (for courses outside the atlas).
function ChipName({ n, title }) {
  const explore = useExploreCourses()
  const name = title || n?.title || (n && explore?.courses[n.id]?.record.title)
  return name ? <span className="chip-name">{name}</span> : null
}

// A course's step, shown small inside its chip, so the order of preparation is visible.
function StepTag({ n }) {
  // A real space before it, so the button reads "CS106A step 1", not "CS106Astep 1".
  return n.step ? <>{' '}<span className="chip-step">step {n.step}</span></> : null
}
const stepTitle = (n) => `${n.title || label(n)}${n.step ? ` · step ${n.step}` : ''}`

// Renders an AND/OR expression. Top-level "all" becomes a list; "any" reads "one of".
function Expr({ e, onSelect, top }) {
  if (typeof e === 'string') return <Code code={e} onSelect={onSelect} />
  if (e.all) {
    if (top) {
      return (
        <ul className="expr-all">
          {e.all.map((x, i) => (
            <li key={i}><Expr e={x} onSelect={onSelect} top={false} /></li>
          ))}
        </ul>
      )
    }
    // Courses taken together, as one "one of" option: an inner box ("Both of these").
    return (
      <div className="all-box">
        <div className="all-label">{e.all.length === 2 ? 'Both of these' : 'All of these'}</div>
        {e.all.map((x, i) => (
          <div key={i} className="all-item">
            <Expr e={x} onSelect={onSelect} />
          </div>
        ))}
      </div>
    )
  }
  if (e.any) {
    // Alternatives: one labelled box ("One of"), options stacked; the label says "or".
    return (
      <div className="one-of-box">
        <div className="one-of-label">One of</div>
        {e.any.map((x, i) => (
          <div key={i} className="one-of-option">
            <Expr e={x} onSelect={onSelect} />
          </div>
        ))}
      </div>
    )
  }
  return null
}
function Requirement({ label, e, onSelect }) {
  if (!e) return null
  const isAll = typeof e === 'object' && e.all
  return (
    <div className="req">
      <div className="req-label">{label}{isAll ? ': all of these' : ''}</div>
      {isAll ? <Expr e={e} onSelect={onSelect} top /> : <div className="req-one"><Expr e={e} onSelect={onSelect} /></div>}
    </div>
  )
}

const PLACEMENT = {
  required: 'placed after its required prerequisites',
  'placed by recommended preparation': 'placed by recommended preparation only',
  'stated starting point': 'a starting point: a source says no earlier university course is needed',
  'assumed starting point': 'an assumed starting point: an undergraduate course that names no prerequisite course',
  'judged starting point': 'a starting point by judgement (reasoning below)',
  judged: 'placed by judgement (reasoning below)',
  unplaced: 'no prerequisite information was found',
  'unplaced, prerequisite chain unresolved': 'it depends on a course that is itself unplaced',
}
function placementText(p) {
  return PLACEMENT[p] || p
}

function sourceLabel(s) {
  if (!s) return null
  if (s === 'catalogue') return 'Stanford catalogue (Explore Courses)'
  if (s === 'course site') return 'the course website'
  if (s === 'judged') return 'a judgement (no stated prerequisite), reasoning below'
  if (s === 'none found') return 'no prerequisite information found'
  return s
}

export function CoursePanel({ id, onSelect, onClose, onFocus, preview }) {
  const explore = useExploreCourses()
  const families = useFamilies()
  const history = useOfferingHistory()
  const [moreText, setMoreText] = useState(false)
  const [allLeads, setAllLeads] = useState(false)
  const [allMaterials, setAllMaterials] = useState(false)
  const n = nodeById.get(id)
  if (!n) return null
  // Catalogue facts come from Explore Courses, Stanford's official catalogue.
  const ec = explore && explore.courses[id]
  const ecRec = ec?.record
  const description = ecRec?.description || ''
  // Long descriptions open as a six-line preview with Read more; shorter ones show in full.
  const longText = description.length > 420
  const lookedUp = Boolean(explore && n.codes.length && !n.historical) // a bare 0 would render as "0"
  const units = ecRec && (ecRec.unitsMin === ecRec.unitsMax ? ecRec.unitsMin : `${ecRec.unitsMin}–${ecRec.unitsMax}`)
  const terms = ec && ec.current ? ec.scheduled_terms.map(termLabel) : []
  const level = { UG: 'Undergraduate', GR: 'Graduate', MED: 'Medical school' }[ecRec?.administrativeInformation?.academicCareer]
  // Each objective is { description, requirementCode? }; one or many.
  const objectives = [ecRec?.learningObjectives?.learningObjective].flat().filter(Boolean)
    .map((o) => (typeof o === 'string' ? o : `${o.description || strings(o).join(' ')}${o.requirementCode ? ` (${o.requirementCode})` : ''}`))
    .filter((t) => t.trim())
  const p = n.prerequisites || {}
  const leadsTo = [...new Set((dependentEdges.get(id) || []).map((e) => e.target))]
    .map((t) => nodeById.get(t))
    .filter(Boolean)
    .sort((a, b) => (a.step || 99) - (b.step || 99) || a.id.localeCompare(b.id, 'en', { numeric: true }))
  const materialLinks = n.links.filter((l) => l.kind === 'material' && l.usable)
  const materials = groupMaterials(materialLinks.filter((l) => !PAID_PROGRAM_RE.test(l.url)))
  const programs = materialLinks.filter((l) => PAID_PROGRAM_RE.test(l.url))
  let catalogue = n.links.filter((l) => l.kind === 'catalogue')
  // Every coded course gets a way to check the catalogue, even without a stored link.
  if (!catalogue.length && n.codes.length && !n.historical) {
    catalogue = [{
      label: 'Search Explore Courses',
      url: `https://explorecourses.stanford.edu/search?q=${encodeURIComponent(n.codes[0])}`,
      context: 'Stanford catalogue search',
    }]
  }
  const paid = n.links.filter((l) => l.kind === 'paid listing')

  return (
    <aside
      className={`panel${preview ? ' preview' : ''}`}
      style={{ '--stream': STREAM_COLOR[streamOf(id)] || 'var(--muted)' }}
      aria-label={`${label(n)} details`}
    >
      <header className="panel-head">
        {preview && <p className="preview-note">Preview. Click the course on the map to keep it here.</p>}
        <h2>
          {n.codes.join(' / ') || n.title} <span className="markers">{n.markers.video ? '📺' : ''}{n.markers.web ? '🌐' : ''}</span>
          {onFocus && !n.external && (
            <button className="focus-arrow" onClick={onFocus} aria-label={`Focus on ${label(n)}`} title={`Focus on ${label(n)}: what it needs and what comes next`}>
              →
            </button>
          )}
        </h2>
        <p className="ptitle">{!n.codes.length ? 'Not a catalogue course' : n.title || ecRec?.title || 'Outside the map\'s routes'}{n.historical ? ' (historical course)' : ''}</p>
        {/* Who teaches it this year, by term. */}
        {(() => {
          const rows = ec?.current ? teachingByTerm(ecRec) : []
          if (!rows.length) {
            const last = lastTaught(id, history)
            // Same term | teacher columns as the current terms, under a small caption.
            return last && (
              <>
                {/* "Last taught" only for a past term with a named teacher: this year's term may be
                    still to come, and a past record without a teacher only shows it was scheduled. */}
                <p className="teaching-caption">{last.current ? 'Scheduled' : last.names.length ? 'Last taught' : 'Latest recorded'}</p>
                <dl className="teaching">
                  <div><dt>{last.term}</dt><dd>{last.names.join(', ') || <span className="muted">teacher not listed</span>}</dd></div>
                </dl>
              </>
            )
          }
          return rows.length > 0 && (
            <dl className="teaching">
              {rows.map(([term, names]) => (
                <div key={term}><dt>{term}</dt><dd>{names.join(', ')}</dd></div>
              ))}
            </dl>
          )
        })()}
        {n.external ? (
          <p className="head-note">
            Outside the map's routes: a course on the map names it as preparation, but it is not one of the map's own
            courses, so it has no step or route here.
          </p>
        ) : (
          <div className="where">
            {n.memberships.map((m, i) => (
              <div key={i} className="membership" style={{ '--stream': STREAM_COLOR[m.stream] }}>
                <span className="chip">{STREAMS[m.stream]}</span>
                <span className="route-path">{m.section} › {m.route} <span className="muted">(course {m.position_in_route})</span></span>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* Lectures and the official course site first, so they are one click away. */}
      {materials.total > 0 && (() => {
        // A description shared by several rows is shown once, on the first of them.
        const shownCtx = new Set()
        return (
          <section>
            <h3>Lectures and materials</h3>
            {materials.groups.map((g) => {
              const rows = allMaterials ? g.rows : g.rows.filter((r) => materials.firstFew.has(r))
              if (!rows.length) return null
              return (
                <div key={g.key} className="material-group">
                  <h4 className="m-group">{g.label}</h4>
                  <ul className="links material-list">
                    {rows.map(({ l, i, year, title, video }) => {
                      // A context that only lists other terms ("Summer'19, Autumn 2018,") would
                      // read as this link's description, so it is dropped.
                      let ctx = linkContext(l, linkTitle(l.label))
                      if (!ctx.replace(new RegExp(TERM_RE.source, 'g'), '').replace(/[\s,;·-]/g, '')) ctx = ''
                      if (shownCtx.has(ctx)) ctx = ''
                      else if (ctx) shownCtx.add(ctx)
                      return (
                        <li key={i}>
                          <a className="material" href={l.url} target="_blank" rel="noreferrer">
                            <span className="m-icon" aria-hidden="true">{video ? '📺' : '🌐'}</span>
                            <span className="m-body">
                              <span className="m-top">
                                {year && <span className="year-chip">{year}</span>}
                                <span className="m-title">{title}</span>
                              </span>
                              {ctx && <span className="link-ctx">{ctx}</span>}
                            </span>
                            <span className="m-go" aria-hidden="true">↗</span>
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })}
            {materials.total > MATERIALS_SHOWN && (
              <button className="more" onClick={() => setAllMaterials(!allMaterials)}>
                {allMaterials ? 'Show fewer' : `Show all ${materials.total}`}
              </button>
            )}
          </section>
        )
      })()}

      {lookedUp && (
        <section className="covers">
          <h3>{description || !ec ? 'What the course covers' : 'From the catalogue'}</h3>
          {description ? (
            <>
              <p className={`description${longText && !moreText ? ' clamped' : ''}`}>{description}</p>
              {longText && (
                <button className="more" onClick={() => setMoreText(!moreText)}>{moreText ? 'Show less' : 'Read more'}</button>
              )}
            </>
          ) : ec ? (
            <p className="small">
              <a href={`https://explorecourses.stanford.edu/search?q=${encodeURIComponent(ec.matched_code)}`} target="_blank" rel="noreferrer">
                Read the course description on Explore Courses
              </a>
            </p>
          ) : (
            <p className="muted small">Course information not available.</p>
          )}
          {objectives.length > 0 && (
            <>
              <h4 className="sub">Learning objectives</h4>
              <ul className="objectives">{objectives.map((o, i) => <li key={i}>{o}</li>)}</ul>
            </>
          )}
          {(units || level || terms.length > 0) && (
            <div className="meta">
              {units && <span className="meta-chip">{units} units</span>}
              {level && <span className="meta-chip">{level}</span>}
              {terms.map((t) => <span key={t} className="meta-chip term">{t}</span>)}
            </div>
          )}
          <p className="muted tiny source-line">
            {ec && catalogueIsLocal && <CopyRecord record={ecRec} label={`${ec.matched_code}, ${ec.catalogue_year}`} />}
            {ec
              ? ec.current
                ? `From the ${ec.catalogue_year} Explore Courses catalogue${ec.scheduled_terms.length ? '' : ', where it is listed but not scheduled this year'}.`
                : `Not in the current catalogue. ${description ? 'Description' : 'Details'} from the ${ec.catalogue_year} Explore Courses catalogue, the latest year it appears.`
              : explore.unconfirmed?.includes(n.id)
                ? 'Its latest Explore Courses record is listed under another course code and title, so it is not shown here until confirmed as this course.'
              : explore.source.years_checked?.length
                ? `Not found in the Explore Courses catalogues for ${explore.source.years_checked.at(-1)} through ${explore.source.years_checked[0]}.`
                : null}
          </p>
        </section>
      )}
      {catalogueAvailable && !explore && n.codes.length > 0 && <p className="muted small">Loading course details…</p>}
      {!n.historical && n.codes.length > 0 && <OfferingHistory id={id} history={history} currentTitle={ecRec?.title || n.title} codes={n.codes} />}
      {LocalEvaluations && <Suspense fallback={null}><LocalEvaluations id={id} /></Suspense>}

      {/* Where it sits and what it needs, together: the step comes from the prerequisites. */}
      {(!n.external || p.required || p.recommended || p.source) && (
        <section>
          <h3>Where it sits and what it needs</h3>
          {!n.external && (
            <p className="step-line">
              <span className="step-badge">{n.step ? `Step ${n.step}` : 'Unplaced'}</span>{' '}
              {placementText(n.placement)}
            </p>
          )}
          {/* The step line already says when a course is a starting point; repeat it only without one. */}
          {n.external && p.entry && <p className="muted">A starting point: no earlier university course is needed.</p>}
          {n.external && p.assumed_entry && <p className="muted">Assumed starting point: an undergraduate course that names no prerequisite course.</p>}
          <Requirement label="Required" e={p.required} onSelect={onSelect} />
          <Requirement label="Recommended" e={p.recommended} onSelect={onSelect} />
          {p.outside && <p><span className="req-label">Also expects:</span> {p.outside}</p>}
          {p.source && (p.quote || p.rec_source ? (
            // Collapsed by default: the source is named, its quoted wording opens on click.
            <details className="source">
              <summary>Source: {sourceLabel(p.source)}</summary>
              {p.quote && <blockquote>{p.quote}</blockquote>}
              {p.rec_source && <div className="muted">Recommended because {p.rec_source}.</div>}
            </details>
          ) : (
            // Nothing to open (e.g. no prerequisite information found): a plain line.
            <p className="source source-plain">Source: {sourceLabel(p.source)}</p>
          ))}
        </section>
      )}

      {leadsTo.length > 0 && (
        <section>
          <h3>Leads to</h3>
          <div className="leads">
            {(allLeads ? leadsTo : leadsTo.slice(0, LEADS_SHOWN)).map((t) => (
              <button key={t.id} className="code-link" style={{ '--stream': STREAM_COLOR[streamOf(t.id)] }} onClick={() => onSelect(t.id)} title={stepTitle(t)}>
                <span className="chip-main">{label(t)}</span><StepTag n={t} />
                <ChipName n={t} />
              </button>
            ))}
          </div>
          {leadsTo.length > LEADS_SHOWN && (
            <button className="more" onClick={() => setAllLeads(!allLeads)}>
              {allLeads ? 'Show fewer' : `Show all ${leadsTo.length}`}
            </button>
          )}
        </section>
      )}

      <RelatedNumbers n={n} families={families} onSelect={onSelect} />


      {(catalogue.length > 0 || paid.length > 0 || programs.length > 0) && (
        <section>
          <h3>Other links</h3>
          <ul className="links">
            {catalogue.map((l, i) => {
              const note = catalogueNote(l.context, Boolean(history?.courses[id] && Object.keys(history.courses[id]).length))
              return <li key={'c' + i}><a href={l.url} target="_blank" rel="noreferrer">{l.label}</a>{note && <span className="muted"> · {note}</span>}</li>
            })}
            {paid.map((l, i) => (
              <li key={'p' + i}><a href={l.url} target="_blank" rel="noreferrer">{l.label}</a> <span className="muted">· paid professional version</span></li>
            ))}
            {programs.map((l, i) => (
              <li key={'g' + i}><a href={l.url} target="_blank" rel="noreferrer">{programLabel(l)}</a> <span className="muted">· paid professional program that includes this course</span></li>
            ))}
          </ul>
        </section>
      )}

    </aside>
  )
}
