// Turns atlas/course-graph.json into map instances, lookups and layout.
import graph from '../atlas/course-graph.json'

// Subjects come from the graph. SUBJECTS only sets display order and colour;
// a subject missing here still appears (after these), with a palette colour.
const SUBJECTS = {
  math: { order: 1, color: '#2f7d4f' },
  cs: { order: 2, color: '#2b5fa8' },
  ai: { order: 3, color: '#a3412a' },
}
const PALETTE = ['#7a4fa3', '#b07d12', '#1f7f86', '#a33a6b', '#5b6b2f']

export const STREAMS = graph.streams // key -> display name
export const STREAM_SHORT = { math: 'Math', cs: 'CS', ai: 'AI' } // subject buttons where space is short
export const STREAM_ORDER = Object.keys(STREAMS).sort(
  (a, b) => (SUBJECTS[a]?.order ?? 99) - (SUBJECTS[b]?.order ?? 99) || a.localeCompare(b),
)
export const STREAM_COLOR = Object.fromEntries(
  STREAM_ORDER.map((s, i) => [s, SUBJECTS[s]?.color || PALETTE[i % PALETTE.length]]),
)

export const nodes = graph.nodes
export const nodeById = new Map(nodes.map((n) => [n.id, n]))

// Entries without a course code (resource bundles, seminars) have no anchor in
// the atlas; address them by their entry number in that list instead.
for (const n of nodes) for (const m of n.memberships) if (!m.anchor) m.anchor = `entry-${m.entry}`

// The name to show for a node: its course code, or its title when it has none.
export const label = (n) => n.codes[0] || n.title || n.id

// Course code -> node id. Historical entries are never targets for a code.
export const idByCode = new Map()
for (const n of nodes) {
  if (n.historical) continue
  for (const c of n.codes) if (!idByCode.has(c)) idByCode.set(c, n.id)
}

export const edges = graph.edges
export const prereqEdges = new Map() // target -> edges in
export const dependentEdges = new Map() // source -> edges out
for (const e of edges) {
  if (!prereqEdges.has(e.target)) prereqEdges.set(e.target, [])
  prereqEdges.get(e.target).push(e)
  if (!dependentEdges.has(e.source)) dependentEdges.set(e.source, [])
  dependentEdges.get(e.source).push(e)
}

// Routes in map order: math, then CS, then AI, each in note order.
export const routes = STREAM_ORDER.flatMap((s) =>
  graph.routes.filter((r) => r.stream === s),
).map((r, i) => ({ ...r, key: `r${i}`, members: [] }))

const routeByName = new Map(routes.map((r) => [`${r.stream}|${r.section}|${r.route}`, r]))
for (const n of nodes) {
  for (const m of n.memberships) {
    const r = routeByName.get(`${m.stream}|${m.section}|${m.route}`)
    if (r) r.members.push({ id: n.id, pos: m.position_in_route, membership: m })
  }
}
for (const r of routes) r.members.sort((a, b) => a.pos - b.pos)

// Layout constants.
export const NODE_W = 168
export const NODE_H = 64
export const GAP_X = 18
const PAD_X = 14
const LABEL_H = 30
const ROW_H = LABEL_H + NODE_H + 18
const ROW_GAP = 14 // space between route rows
const SECTION_GAP = 28 // extra space before each section heading
const PER_ROW = Math.max(...routes.map((r) => r.members.length))
export const GROUP_W = PAD_X * 2 + PER_ROW * NODE_W + (PER_ROW - 1) * GAP_X

// A route box is only as wide as its own cards (the band of outside courses uses the full width).
// Wide enough for its cards and for its one-line label. The label is measured in the label's
// own font (13px semibold) with a small margin; 7.4px a character is the fallback estimate.
const LABEL_FONT = "600 13px Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
let measureCtx = null
function labelWidth(label) {
  if (!label) return 0
  try {
    measureCtx ||= document.createElement('canvas').getContext('2d')
    measureCtx.font = LABEL_FONT
    return Math.ceil(measureCtx.measureText(label).width) + 8
  } catch {
    return Math.ceil(label.length * 7.4)
  }
}
const routeWidth = (n, label = '') =>
  Math.max(PAD_X * 2 + n * NODE_W + (n - 1) * GAP_X, labelWidth(label) + 2 * PAD_X)
function groupBox(key, label, y, rows, kind, stream, width = GROUP_W) {
  return {
    id: key,
    type: 'route',
    position: { x: 0, y },
    data: { label, kind, stream },
    style: { width, height: LABEL_H + rows * (NODE_H + 18) },
    selectable: false,
    draggable: false,
  }
}

function courseNode(instanceId, parentId, col, row, nodeId, extra = {}) {
  return {
    id: instanceId,
    type: 'course',
    parentId,
    extent: 'parent',
    position: { x: PAD_X + col * (NODE_W + GAP_X), y: LABEL_H + row * (NODE_H + 18) },
    data: { nodeId, ...extra },
    draggable: false,
  }
}

// Builds React Flow nodes for a stream filter ('all' or a stream key).
// Returns { rfNodes, instancesOf: Map(nodeId -> [instanceId]) }.
const layoutCache = new Map()
export function buildLayout(filter) {
  if (!layoutCache.has(filter)) layoutCache.set(filter, computeLayout(filter))
  return layoutCache.get(filter)
}

// True if the course appears on the map under this stream filter.
export function visibleIn(id, filter) {
  return filter === 'all' || buildLayout(filter).instancesOf.has(id)
}

function computeLayout(filter) {
  const rfNodes = []
  const instancesOf = new Map()
  const addInstance = (nodeId, instId) => {
    if (!instancesOf.has(nodeId)) instancesOf.set(nodeId, [])
    instancesOf.get(nodeId).push(instId)
  }
  const shown = routes.filter((r) => filter === 'all' || r.stream === filter)
  // This map's width: its widest route row. The faded band wraps to it too, so the band is
  // never wider than the rows that follow.
  const cols = Math.max(1, ...shown.map((r) => r.members.length))
  const width = Math.max(routeWidth(cols), ...shown.map((r) => routeWidth(r.members.length, r.route)))
  const shownIds = new Set(shown.flatMap((r) => r.members.map((m) => m.id)))

  // Prerequisites of shown courses that are not themselves shown:
  // other streams (filtered view) or outside these notes. Shown faded.
  const extra = []
  const seen = new Set()
  for (const id of shownIds) {
    for (const e of prereqEdges.get(id) || []) {
      if (!shownIds.has(e.source) && !seen.has(e.source)) {
        seen.add(e.source)
        extra.push(e.source)
      }
    }
  }
  // One list in the order of the code shown on each card (department, then number), so a
  // learner can find a course by reading along. Colour and the "outside" tag show where
  // each course comes from; grouping by subject list split departments invisibly.
  const cardCode = (id) => (nodeById.has(id) ? label(nodeById.get(id)) : id)
  extra.sort((a, b) => cardCode(a).localeCompare(cardCode(b), 'en', { numeric: true }))

  let y = 0
  const placeExtra = () => {
    if (!extra.length) return
    const rows = Math.ceil(extra.length / cols)
    const label =
      filter === 'all'
        ? 'Prerequisites outside these lists'
        : 'Preparation from other subjects and outside these lists (faded)'
    rfNodes.push(groupBox('extra', label, y, rows, 'extra', undefined, width))
    extra.forEach((id, i) => {
      const inst = `${id}@extra`
      rfNodes.push(courseNode(inst, 'extra', i % cols, Math.floor(i / cols), id, { faded: true }))
      addInstance(id, inst)
    })
    y += LABEL_H + rows * (NODE_H + 18) + ROW_GAP * 3
  }

  if (filter !== 'all') placeExtra()

  let lastSection = null
  let lastStream = null
  for (const r of shown) {
    if (r.stream !== lastStream) {
      rfNodes.push({
        id: `h-${r.stream}`,
        type: 'heading',
        position: { x: 0, y },
        data: { label: STREAMS[r.stream], stream: r.stream, level: 1 },
        selectable: false,
        draggable: false,
      })
      y += 64
      lastStream = r.stream
      lastSection = null
    }
    if (r.section !== lastSection) {
      if (lastSection !== null) y += SECTION_GAP
      rfNodes.push({
        id: `s-${r.key}`,
        type: 'heading',
        position: { x: 0, y },
        data: { label: r.section, stream: r.stream, level: 2 },
        selectable: false,
        draggable: false,
      })
      y += 38
      lastSection = r.section
    }
    const label = r.route
    rfNodes.push(groupBox(r.key, label, y, 1, 'route', r.stream, routeWidth(r.members.length, label)))
    r.members.forEach((m, i) => {
      const inst = `${m.id}@${r.key}`
      rfNodes.push(courseNode(inst, r.key, i, 0, m.id, { routeKey: r.key }))
      addInstance(m.id, inst)
    })
    y += ROW_H + ROW_GAP
  }

  if (filter === 'all') {
    y += ROW_GAP * 2
    placeExtra()
  }
  return { rfNodes, instancesOf, width }
}

export function streamOf(id) {
  const n = nodeById.get(id)
  return n && n.memberships.length ? n.memberships[0].stream : 'outside'
}

// Search by code or title.
export function search(q) {
  const s = q.trim().toLowerCase().replace(/\s+/g, '')
  const t = q.trim().toLowerCase()
  if (!t) return []
  const out = []
  for (const n of nodes) {
    const codeHit = n.codes.some((c) => c.toLowerCase().startsWith(s))
    const titleHit = (n.title || '').toLowerCase().includes(t)
    if (codeHit || titleHit) out.push({ n, rank: codeHit ? 0 : 1 })
  }
  out.sort((a, b) => a.rank - b.rank || a.n.id.localeCompare(b.n.id, 'en', { numeric: true }))
  return out.slice(0, 10).map((x) => x.n)
}

// Counts for the subject chooser.
// What a learner can actually open from a course's panel, for the map's resource filters:
// a lecture playlist (a YouTube playlist or a non-YouTube video series; a single recording
// does not count), and a course site or materials page (any other usable link, except a paid
// Stanford Online program page or a standalone document such as one PDF; those stay in the
// panel but do not make a course site).
const isVideo = (u) => /youtube\.com|youtu\.be|bilibili\.com/.test(u)
const isPlaylist = (u) => isVideo(u) && (/[?&]list=|youtube\.com\/playlist/.test(u) || !/youtube\.com|youtu\.be/.test(u))
const usableMaterials = (n) => (n?.links || []).filter((l) => l.kind === 'material' && l.usable)
export const hasPlaylist = (n) => usableMaterials(n).some((l) => isPlaylist(l.url))
// A single file, or a single Google document, slide deck or Drive file (a Google sheet often
// indexes a course's materials, so it still counts).
const isDocument = (u) =>
  /\.(pdf|pptx?|docx?|zip|ipynb)([?#].*)?$/i.test(u) || /docs\.google\.com\/(document|presentation)\/|drive\.google\.com\/file\//.test(u)
export const hasSite = (n) =>
  usableMaterials(n).some((l) => !isVideo(l.url) && !isDocument(l.url) && !/online\.stanford\.edu\/programs\//.test(l.url))

// The distinct courses on one subject's routes (not its faded preparation band).
export function subjectCourseIds(stream) {
  return [...new Set(routes.filter((r) => r.stream === stream).flatMap((r) => r.members.map((m) => m.id)))]
}

export function subjectStats(stream) {
  const rs = routes.filter((r) => r.stream === stream)
  const ids = new Set(rs.flatMap((r) => r.members.map((m) => m.id)))
  const sections = [...new Set(rs.map((r) => r.section))]
  return { courses: ids.size, routes: rs.length, sections: sections.length, sectionNames: sections }
}
