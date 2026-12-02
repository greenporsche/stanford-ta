import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ReactFlow, ReactFlowProvider, Background, Controls, useReactFlow } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import {
  STREAMS, STREAM_ORDER, STREAM_COLOR, nodeById, prereqEdges, dependentEdges,
  buildLayout, visibleIn, streamOf, search, subjectStats, subjectCourseIds, hasPlaylist, hasSite, NODE_W, NODE_H, STREAM_SHORT,
} from './data.js'
import { CoursePanel, alternativeCodes } from './CoursePanel.jsx'
import { go } from './nav.js'
import { nodeTypes, OfferedFilter } from './nodes.jsx'
import { FocusView } from './FocusView.jsx'
import { useLook } from './theme.js'
import { useExploreCourses, useOfferingHistory, teachersOf, catalogueAvailable, lastOfferedYear, firstOfferedYear } from './details.js'
import { LookMenu } from './LookMenu.jsx'
import { useGentleCtrlZoom, clampViewport, usePaneSize, useAfterRotation } from './gentleZoom.js'
import { useScrollMode, scrollProps, useTouchOnly } from './scrollMode.js'
import { ScrollSwitch } from './ScrollSwitch.jsx'
import { useSideSize } from './sideSize.js'
import { ViewportReadout } from './ViewportReadout.jsx'

// ?debug in the address shows a live viewport readout (development server only).
const SHOW_READOUT = import.meta.env.DEV && new URLSearchParams(window.location.search).has('debug')

// ---- hash routing ----
//   #/                     subject chooser
//   #/ai                   one subject's map
//   #/ai/course/CS229      that map with a course selected
//   #/course/CS229         resolves to the course's own subject
function readHash() {
  const h = decodeURIComponent(window.location.hash.replace(/^#\/?/, ''))
  const [a, b, c, d] = h.split('/')
  if (a === 'course' && nodeById.has(b)) return { subject: homeSubject(b, null), course: b, redirect: true }
  if (STREAMS[a]) {
    if (b === 'course' && nodeById.has(c)) return { subject: a, course: c }
    if (b === 'focus' && nodeById.has(c)) return { subject: a, course: c, focus: true }
    return { subject: a }
  }
  return {}
}

// The subject page a course belongs on: stay on the current subject if it shows
// the course (as a member or as faded preparation), else the course's own subject.
export function homeSubject(id, current) {
  if (current && visibleIn(id, current)) return current
  const n = nodeById.get(id)
  if (n.memberships.length) return n.memberships[0].stream
  return STREAM_ORDER.find((s) => visibleIn(id, s)) || STREAM_ORDER[0]
}

const START_VIEW = { x: 24, y: 20, zoom: 0.8 }
const HOVER_IN_MS = 90
const EDGE = 48 // margin around the map that the view may show
const FIT_MARGIN = 24 // ⌘0's gentle margin either side when fitting the map's width
const HOVER_OUT_MS = 250


function MapView({ filter, selected, onSelect, onHover, colorMode, jumpTo }) {
  const { rfNodes, instancesOf, width: mapW } = useMemo(() => buildLayout(filter), [filter])
  const [selInst, setSelInst] = useState(null)
  const [hoverInst, setHoverInst] = useState(null)
  const flow = useReactFlow()
  const wrap = useRef(null)

  // The map can't be moved past its own edges (plus a small margin), so the rows
  // can't slide off the screen into empty space.
  const extent = useMemo(() => {
    let bottom = 0
    for (const n of rfNodes) if (!n.parentId) bottom = Math.max(bottom, n.position.y + (n.style?.height || 60))
    return [[-EDGE, -EDGE], [mapW + EDGE, bottom + EDGE]]
  }, [rfNodes, mapW])
  // The furthest you can zoom out shows the whole map, its full width and its full height,
  // with a small margin; computed from the pane's live size (it changes with the window and
  // the sidebar). ⌘0 still fits the width.
  const pane = usePaneSize(wrap)
  const mapHeight = extent[1][1] - extent[0][1] - 2 * EDGE
  const minZoom = pane.w
    ? Math.min(2, Math.max(0.02, Math.min((pane.w - 2 * FIT_MARGIN) / mapW, (pane.h - 2 * FIT_MARGIN) / mapHeight)))
    : 0.05
  useGentleCtrlZoom(wrap, flow, { minZoom, maxZoom: 2, extent })
  // If the pane widens past the current zoom's limit, zoom in to the new minimum,
  // keeping the middle of the view where it is.
  useEffect(() => {
    if (!pane.w) return
    const { x, y, zoom } = flow.getViewport()
    if (zoom >= minZoom - 1e-3) return
    const cx = (pane.w / 2 - x) / zoom
    const cy = (pane.h / 2 - y) / zoom
    flow.setViewport(clampViewport({ x: pane.w / 2 - cx * minZoom, y: pane.h / 2 - cy * minZoom, zoom: minZoom }, extent, pane.w, pane.h))
  }, [minZoom, pane, flow, extent])
  // Turning the tablet: fit the map's width to the new pane, keeping the part of the map
  // that was at the middle of the screen (your course, or where you were reading) there.
  useAfterRotation(
    pane,
    (before) => {
      const { y, zoom } = flow.getViewport()
      return (before.h / 2 - y) / zoom // map y at the middle of the old view
    },
    (middle) => {
      const box = wrap.current?.getBoundingClientRect()
      if (!box) return
      const zoom = Math.min(2, Math.max(minZoom, (box.width - 2 * FIT_MARGIN) / mapW))
      const target = { x: FIT_MARGIN, y: box.height / 2 - middle * zoom, zoom }
      flow.setViewport(clampViewport(target, extent, box.width, box.height), { duration: 250 })
    },
  )
  // A section link in the empty panel: bring that heading to the top of the view, at the
  // current zoom, selecting nothing.
  useEffect(() => {
    if (!jumpTo) return
    const n = rfNodes.find((x) => x.id === jumpTo.id)
    const box = wrap.current?.getBoundingClientRect()
    if (!n || !box) return
    const zoom = flow.getZoom()
    const target = { x: FIT_MARGIN - n.position.x * zoom, y: 12 - n.position.y * zoom, zoom }
    flow.setViewport(clampViewport(target, extent, box.width, box.height), { duration: 300 })
    // only when a new jump is asked for
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jumpTo])
  const scroll = scrollProps(useScrollMode())

  // Hover changes wait a moment, so crossing the gap between two cards, or
  // sweeping over cards on the way somewhere, doesn't relight the whole map.
  const hoverTimer = useRef(null)
  const hoverTo = (inst, nodeId, delay) => {
    clearTimeout(hoverTimer.current)
    hoverTimer.current = setTimeout(() => {
      setHoverInst(inst)
      if (nodeId) onHover(nodeId)
    }, delay)
  }
  useEffect(() => () => clearTimeout(hoverTimer.current), [])

  // The instance of the selected course that the learner clicked, else its first one.
  const activeInst = selected
    ? selInst && selInst.startsWith(selected + '@') && rfNodes.some((n) => n.id === selInst)
      ? selInst
      : (instancesOf.get(selected) || [])[0]
    : null

  // The lit course: the one under the pointer, else the pinned (clicked) one.
  // Its connections are drawn; the pinned card keeps a marker either way.
  const hovered = hoverInst && rfNodes.find((n) => n.id === hoverInst)?.data.nodeId
  const lit = hovered || selected
  const litInst = hovered ? hoverInst : activeInst

  const { nodes, edges } = useMemo(() => {
    if (!lit) return { nodes: rfNodes, edges: [] }
    const alts = alternativeCodes(nodeById.get(lit))
    const pre = new Set((prereqEdges.get(lit) || []).map((e) => e.source))
    const dep = new Set((dependentEdges.get(lit) || []).map((e) => e.target))
    const nodes = rfNodes.map((n) => {
      if (n.type !== 'course') return n
      const id = n.data.nodeId
      const role = id === lit ? 'selected' : pre.has(id) ? 'prereq' : dep.has(id) ? 'dependent' : 'dim'
      return { ...n, data: { ...n.data, role, pinned: n.id === activeInst }, selected: n.id === activeInst }
    })
    const edges = []
    if (litInst) {
      for (const [i, e] of (prereqEdges.get(lit) || []).entries()) {
        const src = (instancesOf.get(e.source) || [])[0]
        if (!src) continue
        const alt = alts.has(e.source)
        edges.push({
          id: `in-${i}-${e.source}-${e.target}`,
          source: src,
          target: litInst,
          className: `edge-in type-${e.type}${alt ? ' alt' : ''}`,
          label: alt ? 'one of' : e.type === 'required' ? undefined : e.type,
          markerEnd: { type: 'arrowclosed' },
        })
      }
      for (const [i, e] of (dependentEdges.get(lit) || []).entries()) {
        const tgt = (instancesOf.get(e.target) || [])[0]
        if (!tgt) continue
        edges.push({
          id: `out-${i}-${e.source}-${e.target}`,
          source: litInst,
          target: tgt,
          className: `edge-out type-${e.type}`,
          markerEnd: { type: 'arrowclosed' },
        })
      }
    }
    return { nodes, edges }
  }, [rfNodes, instancesOf, lit, litInst, activeInst])

  // Centre the selected course when it is chosen from search or the panel.
  useEffect(() => {
    if (!activeInst) return
    const n = rfNodes.find((x) => x.id === activeInst)
    if (!n) return
    const parent = rfNodes.find((x) => x.id === n.parentId)
    const x = (parent ? parent.position.x : 0) + n.position.x + NODE_W / 2
    const y = (parent ? parent.position.y : 0) + n.position.y + NODE_H / 2
    // Centre it (a little left of centre, clear of the panel), but never past the
    // map's edges: setCenter does not respect translateExtent, so clamp here.
    const zoom = Math.max(flow.getZoom(), 0.8)
    const box = wrap.current?.getBoundingClientRect()
    const w = box?.width || window.innerWidth
    const h = box?.height || window.innerHeight
    flow.setViewport(clampViewport({ x: w / 2 - (x + 180) * zoom, y: h / 2 - y * zoom, zoom }, extent, w, h), { duration: 400 })
    // only when the selection changes, not on every re-render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, filter])

  // ⌘+ / ⌘− zoom the map (not the page). ⌘0 / Ctrl+0 fits the map's width to the pane with a gentle margin, keeping the
  // part of the map at the middle of the screen where it is (like fit-width in a reader).
  useEffect(() => {
    const onKey = (e) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey) return
      if (e.target.closest?.('input, textarea, [contenteditable="true"]')) return
      // ⌘+ / ⌘− zoom the map instead of the page, within the map's zoom limits and edges.
      if (e.key === '=' || e.key === '+') { e.preventDefault(); flow.zoomIn({ duration: 150 }); return }
      if (e.key === '-' || e.key === '_') { e.preventDefault(); flow.zoomOut({ duration: 150 }); return }
      if (e.key !== '0' || e.shiftKey) return
      e.preventDefault()
      const box = wrap.current?.getBoundingClientRect()
      if (!box) return
      const { y, zoom: z0 } = flow.getViewport()
      const zoom = Math.min(2, Math.max(0.08, (box.width - 2 * FIT_MARGIN) / mapW))
      const middle = (box.height / 2 - y) / z0 // map y at the middle of the pane
      const target = { x: FIT_MARGIN, y: box.height / 2 - middle * zoom, zoom }
      flow.setViewport(clampViewport(target, extent, box.width, box.height), { duration: 250 })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [flow, extent])

  // A new stream filter starts at the top of the map, at reading zoom.
  useEffect(() => {
    if (!selected || !visibleIn(selected, filter)) flow.setViewport(START_VIEW, { duration: 250 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter])

  return (
    <ReactFlow
      ref={wrap}
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      colorMode={colorMode}
      // Scroll moves or zooms, per the learner's switch (scrollMode.js).
      {...scroll}
      onNodeClick={(_, n) => {
        if (n.type !== 'course') return
        setSelInst(n.id)
        onSelect(n.data.nodeId)
      }}
      onNodeMouseEnter={(_, n) => {
        if (n.type === 'course') hoverTo(n.id, n.data.nodeId, HOVER_IN_MS)
      }}
      onNodeMouseLeave={() => hoverTo(null, null, HOVER_OUT_MS)}
      onPaneClick={() => {
        clearTimeout(hoverTimer.current)
        setHoverInst(null)
        onHover(null)
        onSelect(null)
      }}
      nodesDraggable={false}
      nodesConnectable={false}
      minZoom={minZoom}
      maxZoom={2}
      defaultViewport={START_VIEW}
      translateExtent={extent}
      proOptions={{ hideAttribution: false }}
    >
      <Background gap={24} size={1} />
      <Controls showInteractive={false}>
        <ScrollSwitch />
      </Controls>
    </ReactFlow>
  )
}

function Search({ onPick }) {
  const [q, setQ] = useState('')
  const explore = useExploreCourses()
  const history = useOfferingHistory()
  // Instructor name -> the atlas courses they lead (this year, plus past years when known).
  const teachers = useMemo(() => {
    const index = new Map()
    if (!explore) return index
    for (const n of nodeById.values()) {
      if (n.historical) continue
      for (const [name, term] of teachersOf(n.id, explore, history)) {
        if (!index.has(name)) index.set(name, [])
        index.get(name).push({ n, term })
      }
    }
    return index
  }, [explore, history])
  // Ranking: an exact course code; then teachers whose surname (or any name word) is exactly
  // the query, even two letters ("Ma"); then course code-prefix / title matches; then
  // teachers whose name contains the query (3+ letters).
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return []
    const code = t.replace(/\s+/g, '').toUpperCase()
    const courses = search(q).map((n) => ({ n }))
    const exactCode = courses.filter((h) => h.n.codes.includes(code))
    const restCourses = courses.filter((h) => !h.n.codes.includes(code))
    const exactTeacher = []
    const partialTeacher = []
    for (const [name, list] of teachers) {
      const words = name.toLowerCase().split(/\s+/)
      const exact = words.includes(t)
      const partial = !exact && t.length >= 3 && name.toLowerCase().includes(t)
      if (!exact && !partial) continue
      for (const { n, term } of list) (exact ? exactTeacher : partialTeacher).push({ n, teacher: name, term })
    }
    const seen = new Set()
    const out = []
    for (const h of [...exactCode, ...exactTeacher, ...restCourses, ...partialTeacher]) {
      if (seen.has(h.n.id)) continue
      seen.add(h.n.id)
      out.push(h)
    }
    return out.slice(0, 12)
  }, [q, teachers])
  return (
    <div className="search">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && hits[0]) {
            onPick(hits[0].n.id)
            setQ('')
          }
          if (e.key === 'Escape') setQ('')
        }}
        placeholder={catalogueAvailable ? 'Search courses or teachers' : 'Search courses'}
        aria-label={catalogueAvailable ? 'Find a course or teacher' : 'Find a course'}
      />
      {hits.length > 0 && (
        <ul className="hits">
          {hits.map(({ n, teacher, term }) => (
            <li key={n.id}>
              <button onClick={() => { onPick(n.id); setQ('') }}>
                <b>{n.codes.join(' / ') || n.title}</b> {n.codes.length ? n.title || '(outside the map\'s routes)' : '(not a catalogue course)'}
                {n.historical ? ' (historical)' : ''}
                {teacher && <span className="hit-teacher"> · taught by {teacher}, {term}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// Year filters on the maps: "Offered since" (latest real offering) and "New since" (first
// real offering). Choices are this calendar year and a few before it. Each is remembered and
// carried in the link (bemyta.com/stanford/?since=2025&new=2024#/ai).
const THIS_YEAR = new Date().getFullYear()
const SINCE_YEARS = [0, 1, 2, 3, 5].map((k) => THIS_YEAR - k)
function useYearSetting(param, key) {
  const [value, setValue] = useState(() => {
    const fromLink = Number(new URLSearchParams(window.location.search).get(param))
    if (fromLink) return fromLink
    try { return Number(localStorage.getItem(key)) || 0 } catch { return 0 }
  })
  const set = (y) => {
    setValue(y)
    try { localStorage.setItem(key, String(y || '')) } catch { /* not remembered */ }
    // Keep the address in step, so a copied link carries the choice and a reload keeps it.
    const url = new URL(window.location.href)
    if (y) url.searchParams.set(param, String(y))
    else url.searchParams.delete(param)
    window.history.replaceState(null, '', url)
  }
  return [value, set]
}

export default function App() {
  const { look, choose, colorMode } = useLook()
  const [since, setSince] = useYearSetting('since', 'bemyta-offered-since')
  const [newSince, setNewSince] = useYearSetting('new', 'bemyta-new-since')
  const offeringHistory = useOfferingHistory()
  const [needVideo, setNeedVideo] = useYearSetting('video', 'bemyta-need-video')
  const [needSite, setNeedSite] = useYearSetting('site', 'bemyta-need-site')
  // While any filter is on, a course dims unless it matches every one of them:
  // - Last taught: its history has a started, uncancelled term in `since` or later;
  // - First taught: its first such term is in `newSince` or later;
  // - lecture playlist / course site: a link the course panel offers (see hasPlaylist, hasSite).
  // Courses without a history record (talk series, held-back records) dim under a year filter:
  // only confirmed matches stay bright.
  const notOffered = useMemo(() => {
    const years = (since || newSince) && offeringHistory
    if (!years && !needVideo && !needSite) return null
    const cache = new Map()
    return (id) => {
      if (!cache.has(id)) {
        const n = nodeById.get(id)
        let dim = Boolean((needVideo && !hasPlaylist(n)) || (needSite && !hasSite(n)))
        if (!dim && years) {
          const h = offeringHistory.courses[id]
          const known = h && Object.keys(h).length > 0
          const old = since && (lastOfferedYear(h) ?? 0) < since
          const notNew = newSince && (firstOfferedYear(h) ?? 0) < newSince
          dim = known ? Boolean(old || notNew) : true
        }
        cache.set(id, dim)
      }
      return cache.get(id)
    }
  }, [since, newSince, needVideo, needSite, offeringHistory])
  const [route, setRoute] = useState(readHash)
  useEffect(() => {
    const on = () => setRoute(readHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  // Old-style #/course/X links move to the course's subject page.
  useEffect(() => {
    if (route.redirect) window.location.replace(`#/${route.subject}/course/${route.course}`)
  }, [route])

  const subject = route.subject || null
  // On the maps, a sideways trackpad swipe should move the map, not send the browser
  // back or forward. Swipe navigation stays normal on the other pages.
  useEffect(() => {
    const onMap = Boolean(subject)
    document.documentElement.classList.toggle('no-swipe-nav', onMap)
    return () => document.documentElement.classList.remove('no-swipe-nav')
  }, [subject])
  const selected = route.course || null
  // Hovering a card previews it in the side panel; a click pins it (the URL).
  // A pinned course always wins; the preview clears with any page change.
  const [preview, setPreview] = useState(null)
  const [jumpTo, setJumpTo] = useState(null) // { id } of a map heading to bring into view
  const touchOnly = useTouchOnly()
  useEffect(() => setPreview(null), [subject, selected, route.focus])
  const shown = selected || (route.focus ? null : preview)
  const [sideOpen, setSideOpen] = useState(() => {
    try { return localStorage.getItem('stanfordta-side') !== 'closed' } catch { return true }
  })
  const mainRef = useRef(null)
  const sideSize = useSideSize(mainRef)
  const setSide = (open) => {
    setSideOpen(open)
    try { localStorage.setItem('stanfordta-side', open ? 'open' : 'closed') } catch { /* not remembered */ }
  }
  const onSelect = useCallback(
    (id) => {
      if (!id) return go(subject || '')
      go(`${homeSubject(id, subject)}/course/${id}`)
    },
    [subject],
  )
  // Choosing a subject keeps a selected course only if that subject shows it.
  const chooseSubject = (s) => go(selected && visibleIn(selected, s) ? `${s}/course/${selected}` : s)

  return (
    <div className="app">
      {SHOW_READOUT && <ViewportReadout />}
      <header>
        <div className="brand">
          <h1><a href="#/" className="home-link">BeMyTA · Stanford course map</a></h1>
          <p className="disclaimer">
            An unofficial, independent student project. Not affiliated with or endorsed by Stanford University.
          </p>
        </div>
        {/* The home page has its own large search; maps keep this one. */}
        {subject && <Search onPick={onSelect} />}
        <nav className="filters segmented" aria-label="Subject">
          {STREAM_ORDER.map((s) => (
            <button
              key={s}
              className={subject === s ? 'on' : ''}
              style={{ '--stream': STREAM_COLOR[s] }}
              onClick={() => chooseSubject(s)}
              aria-label={STREAMS[s]}
              title={STREAMS[s]}
            >
              {/* Full names on wide screens; Math / CS / AI where space is short (styles.css). */}
              <span className="dot" /> <span className="full-name">{STREAMS[s]}</span>
              <span className="short-name" aria-hidden="true">{STREAM_SHORT[s] || STREAMS[s]}</span>
            </button>
          ))}
        </nav>
        <div className="top-right">
          <LookMenu look={look} onChoose={choose} />
        </div>
      </header>
      {subject ? (
        <OfferedFilter.Provider value={notOffered}>
        <main ref={mainRef}>
          <div className="map">
            {/* Filters sit on the map, top right, so the top bar stays one line. */}
            <div className="year-filters on-map">
              <label className="offered-since" title="Dim courses first taught before this year, to find new ones (records start in 2005–06)">
                <span>First taught</span>
                <select value={newSince || ''} onChange={(e) => setNewSince(Number(e.target.value) || 0)}>
                  <option value="">any year</option>
                  {SINCE_YEARS.map((y) => <option key={y} value={y}>{y} or later</option>)}
                </select>
              </label>
              <label className="offered-since" title="Dim courses whose most recent class was before this year (terms that have started; cancelled terms don't count)">
                <span>Last taught</span>
                <select value={since || ''} onChange={(e) => setSince(Number(e.target.value) || 0)}>
                  <option value="">any year</option>
                  {SINCE_YEARS.map((y) => <option key={y} value={y}>{y} or later</option>)}
                </select>
              </label>
              <label className="offered-since check" title="Dim courses without a free lecture playlist (a single recorded talk does not count)">
                <input type="checkbox" checked={Boolean(needVideo)} onChange={(e) => setNeedVideo(e.target.checked ? 1 : 0)} />
                <span>📺 Has lecture playlist</span>
              </label>
              <label className="offered-since check" title="Dim courses without a public course site or materials">
                <input type="checkbox" checked={Boolean(needSite)} onChange={(e) => setNeedSite(e.target.checked ? 1 : 0)} />
                <span>🌐 Has course site</span>
              </label>
              {notOffered && !route.focus && (() => {
                const ids = subjectCourseIds(subject)
                const bright = ids.filter((id) => !notOffered(id)).length
                return <span className="filter-count" aria-live="polite"><b>{bright}</b> of {ids.length} {STREAM_SHORT[subject] || STREAMS[subject]} courses match</span>
              })()}
            </div>
            {route.focus ? (
              <FocusView
                id={selected}
                subject={subject}
                colorMode={colorMode}
                onFocus={(id) => go(`${subject}/focus/${id}`)}
                onBack={() => go(`${homeSubject(selected, subject)}/course/${selected}`)}
              />
            ) : (
              <ReactFlowProvider>
                <MapView filter={subject} selected={selected} onSelect={onSelect} onHover={setPreview} colorMode={colorMode} jumpTo={jumpTo} />
              </ReactFlowProvider>
            )}
            {!shown && <Legend />}
          </div>
          {/* The sidebar is always there (no jumping in and out); the arrow on its edge
              tucks it away or brings it back, and that choice is remembered. */}
          <div className={`side${sideOpen ? '' : ' collapsed'} ${sideSize.className}`} style={sideSize.style}>
            {sideOpen && <div className="side-grip" {...sideSize.grip} />}
            <button
              className="side-toggle"
              onClick={() => setSide(!sideOpen)}
              aria-expanded={sideOpen}
              aria-label={sideOpen ? 'Hide the course panel' : 'Show the course panel'}
              title={sideOpen ? 'Hide the course panel' : 'Show the course panel'}
            >
              {sideOpen ? '›' : '‹'}
            </button>
            {sideOpen ? (
              shown ? (
                <CoursePanel
                  key={shown}
                  id={shown}
                  preview={!selected}
                  onSelect={route.focus ? (id) => go(`${subject}/focus/${id}`) : onSelect}
                  onClose={() => (selected ? onSelect(null) : setPreview(null))}
                  onFocus={route.focus ? null : () => go(`${subject}/focus/${shown}`)}
                />
              ) : (
                <aside className="panel panel-empty" aria-label="Course details">
                  <p className="empty-title">Course details</p>
                  <p className="muted">
                    {touchOnly
                      ? 'Tap a course on the map to see it here.'
                      : 'Point at a course on the map to preview it here. Click it to keep it here.'}
                  </p>
                  {subject && !route.focus && <SectionLinks subject={subject} onJump={(id) => setJumpTo({ id })} />}
                </aside>
              )
            ) : (
              shown && <div className="side-code" title={`${shown} is selected`}>{shown}</div>
            )}
          </div>
        </main>
        </OfferedFilter.Provider>
      ) : (
        <SubjectChooser onPick={onSelect} />
      )}
    </div>
  )
}

// Starter goals for the home page, chosen by hand. Each stage's courses are prerequisites
// (directly or through other courses) of every course in the next stage; checked against the
// map's prerequisite links on 2026-12-01. A card opens the last course's preparation view.
const GOALS = [
  { title: 'Machine learning', blurb: 'The core ML course and the maths it needs.', stages: [['MATH51', 'CS109'], ['CS229']] },
  { title: 'Deep learning', blurb: 'Neural networks, from the ground up.', stages: [['MATH51', 'CS109'], ['CS230']] },
  { title: 'Large language models', blurb: 'From ML to NLP to building a language model.', stages: [['CS229'], ['CS224N'], ['CS336']] },
  { title: 'Computer vision', blurb: 'Deep learning for images.', stages: [['MATH51', 'CS109'], ['CS231N']] },
  { title: 'Reinforcement learning', blurb: 'Agents that learn by acting.', stages: [['CS229'], ['CS234']] },
  { title: 'Programming foundations', blurb: "Stanford's intro programming sequence.", stages: [['CS106A'], ['CS106B'], ['CS107']] },
]

function GoalCard({ goal }) {
  const last = goal.stages[goal.stages.length - 1].at(-1)
  const href = `#/${homeSubject(last, null)}/focus/${last}`
  return (
    <a href={href} className="goal-card">
      <span className="goal-title">{goal.title}</span>
      <span className="goal-blurb">{goal.blurb}</span>
      <span className="goal-route">
        {goal.stages.map((stage, i) => (
          <span key={i} className="goal-stage">
            {i > 0 && <span className="goal-arrow" aria-label="then">→</span>}
            {stage.map((code, j) => {
              const n = nodeById.get(code)
              return (
                <span key={code} className="goal-stage-item">
                  {j > 0 && <span className="goal-plus" aria-label="and">+</span>}
                  <span className="goal-chip" style={{ '--stream': STREAM_COLOR[streamOf(code)] }} title={n?.title}>
                    {code}{n?.markers.video && <span className="tv" title="Free lecture videos">📺</span>}
                  </span>
                </span>
              )
            })}
          </span>
        ))}
      </span>
      <span className="goal-cta">See the route →</span>
    </a>
  )
}

function SubjectChooser({ onPick }) {
  // Figures for the proof line, counted from the map's data.
  const stats = useMemo(() => {
    const coded = [...nodeById.values()].filter((n) => n.codes.length && !n.external)
    let links = 0
    for (const es of prereqEdges.values()) links += es.length
    return { courses: coded.length, video: coded.filter((n) => n.markers.video).length, links }
  }, [])
  return (
    <main className="chooser">
      <section className="hero">
        <h2>What do you want to learn?</h2>
        <p>
          Find where to start, what each Stanford course needs, and where to watch its lectures for free.
        </p>
        <div className="hero-search"><Search onPick={onPick} /></div>
        <p className="proof">
          {stats.courses} courses mapped · {stats.links} prerequisite links · free lecture videos for {stats.video} courses
        </p>
      </section>

      <h3 className="home-label">Start with a goal</h3>
      <div className="goals">
        {GOALS.map((g) => <GoalCard key={g.title} goal={g} />)}
      </div>

      <h3 className="home-label">Or browse a whole subject</h3>
      <div className="subjects">
        {STREAM_ORDER.map((s) => {
          const st = subjectStats(s)
          return (
            <a key={s} href={`#/${s}`} className="subject-row" style={{ '--stream': STREAM_COLOR[s] }}>
              <span className="card-title">{STREAMS[s]}</span>
              <span className="muted small">{st.courses} courses · {st.routes} routes</span>
              <span className="card-cta">Open map →</span>
            </a>
          )
        })}
      </div>

      <section className="how">
        <h3>How the maps work</h3>
        <ol>
          <li><b>Routes run left to right</b>, from first courses to advanced ones.</li>
          <li><b>Point at a course</b> to light up what it needs and what it leads to, with its details on the right.</li>
          <li><b>Press the → arrow</b> next to a course to focus on it: its preparation, with links to follow it back.</li>
        </ol>
      </section>

      <footer className="chooser-foot muted small">
        Routes, steps and prerequisites are compiled by hand from Stanford's public course pages and catalogue.{' '}
        {catalogueAvailable ? "Terms, teachers and offering history come from Explore Courses, Stanford's course catalogue; each course links to its official page there. " : 'Each course links to its official page in Explore Courses, Stanford\'s course catalogue. '}More subjects can be added later.
      </footer>
    </main>
  )
}

// The map key can be dismissed and brought back; the choice is remembered.
const LEGEND_KEY = 'stanfordta-key-hidden'
function legendHidden() {
  try { return localStorage.getItem(LEGEND_KEY) === '1' } catch { return false }
}

// The key line that matches the current scroll setting.
// The empty panel's table of contents: the map's sections in map order; a click brings
// that heading to the top of the map.
function SectionLinks({ subject, onJump }) {
  const items = useMemo(() => {
    const { rfNodes } = buildLayout(subject)
    const out = []
    for (const n of rfNodes) {
      if (n.id === 'extra') out.push({ id: n.id, label: 'Preparation from other subjects', faded: true })
      else if (n.type === 'heading' && n.data.level === 2) {
        out.push({ id: n.id, label: n.data.label, routes: 0 })
      } else if (n.type === 'route' && n.data.kind === 'route' && out.length) out[out.length - 1].routes++
    }
    return out
  }, [subject])
  if (!items.length) return null
  return (
    <nav className="section-links" aria-label="Sections of this map">
      <p className="section-links-title">Sections</p>
      <ul>
        {items.map((it) => (
          <li key={it.id}>
            <button type="button" className={it.faded ? 'faded' : ''} onClick={() => onJump(it.id)}>
              {it.label}
              {it.routes > 0 && <span className="muted"> · {it.routes} {it.routes === 1 ? 'route' : 'routes'}</span>}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function ScrollHelp() {
  const mode = useScrollMode()
  if (useTouchOnly()) return <li>Drag to move around. Pinch, or use the + and − buttons, to zoom.</li>
  return mode === 'zoom' ? (
    <li>Scroll to zoom. Hold <b>Space</b> or <b>Alt</b> (Option ⌥ on a Mac) and scroll to move around, or drag the background. Switch with the 🔍 button beside + and −.</li>
  ) : (
    <li>Scroll or swipe to move around, or drag the background. To zoom, pinch, hold <b>⌘</b> (<b>Ctrl</b> on Windows) and scroll, or use the + and − buttons. Switch with the ✋ button beside + and −.</li>
  )
}

function Legend() {
  const [open, setOpen] = useState(() => !legendHidden())
  const touchOnly = useTouchOnly()
  const set = (v) => {
    setOpen(v)
    try { v ? localStorage.removeItem(LEGEND_KEY) : localStorage.setItem(LEGEND_KEY, '1') } catch { /* not remembered */ }
  }
  if (!open) {
    return (
      <button className="legend-show" onClick={() => set(true)} aria-label="Show the map key">ⓘ Map key</button>
    )
  }
  return (
    <div className="legend">
      <div className="legend-head">
        <b>How to read the map</b>
        <button className="legend-close" onClick={() => set(false)} aria-label="Hide the map key" title="Hide the key">×</button>
      </div>
      <ul>
          <li>Each row is a learning route. Read it left to right.</li>
          <li><b>step N</b>: how many courses of preparation come before it. <b>—</b> means unplaced.</li>
          <li>📺 free recorded lectures · 🌐 public course site or materials</li>
          <ScrollHelp />
          <li>{touchOnly
            ? 'Tap a course to light up its connections and see its details in the panel.'
            : 'Point at a course to light up its connections and preview it on the right. Click it to keep it there.'}</li>
          <li><span className="sw sw-req" /> required <span className="sw sw-rec" /> recommended <span className="sw sw-alt" /> one of several options</li>
      </ul>
    </div>
  )
}
