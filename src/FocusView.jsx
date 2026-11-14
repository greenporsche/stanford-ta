// "Focus on this course": one course, its preparation as explicit groups, and
// (on request) what it leads to. Alternatives are drawn inside one boxed
// "one of" group, so the picture never implies every alternative is required.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ReactFlow, ReactFlowProvider, Background, Controls, useReactFlow } from '@xyflow/react'
import { nodeById, idByCode, dependentEdges, NODE_W, NODE_H } from './data.js'
import { nodeTypes } from './nodes.jsx'
import { useGentleCtrlZoom, usePaneSize, useAfterRotation } from './gentleZoom.js'
import { useScrollMode, scrollProps } from './scrollMode.js'
import { ScrollSwitch } from './ScrollSwitch.jsx'

const GAP = 16
const PAD = 12
const LABEL_H = 26
const COL_GAP = 140
const FOCUS_EDGE = 80 // margin around the focus layout that the view may show
const FIT_PAD = 0.15 // the fitted view's padding
const FIT_MAX = 1.1 // the fitted view never zooms in past this

// Requirement expression -> slots. A slot is a list of options; an option is a
// list of codes taken together. One option with one code is a plain course.
export function toSlots(e) {
  if (!e) return []
  if (typeof e === 'string') return [[[e]]]
  if (e.all) return e.all.flatMap((x) => toSlots(x))
  if (e.any) return [e.any.map((x) => (typeof x === 'string' ? [x] : flatCodes(x)))]
  return []
}
function flatCodes(e) {
  if (typeof e === 'string') return [e]
  return (e.all || e.any || []).flatMap(flatCodes)
}

const idOf = (code) => idByCode.get(code) || null

function layout(id, showNext) {
  const n = nodeById.get(id)
  const p = n.prerequisites || {}
  const groups = [
    ...toSlots(p.required).map((options) => ({ options, kind: 'required' })),
    ...toSlots(p.recommended).map((options) => ({ options, kind: 'recommended' })),
  ]
  const rf = []
  const edges = []
  let y = 0
  let leftW = NODE_W

  groups.forEach((g, gi) => {
    const single = g.options.length === 1 && g.options[0].length === 1
    if (single) {
      const code = g.options[0][0]
      const nid = `g${gi}`
      rf.push(card(nid, code, 0, y, null, { kind: g.kind }))
      edges.push(edge(nid, g.kind, null))
      y += NODE_H + GAP * 2
      return
    }
    // An option of two or more courses taken together sits in its own
    // "all of" sub-box, so a pair never reads as two separate alternatives.
    const optW = (o) => (o.length === 1 ? NODE_W : PAD * 2 + o.length * NODE_W + (o.length - 1) * GAP)
    const optH = (o) => (o.length === 1 ? NODE_H : LABEL_H + NODE_H + PAD)
    const w = PAD * 2 + Math.max(...g.options.map(optW))
    const h = LABEL_H + g.options.reduce((a, o) => a + optH(o) + GAP, 0) - GAP + PAD
    leftW = Math.max(leftW, w)
    const box = `g${gi}`
    const oneOf = g.options.length > 1
    const label = (oneOf ? 'one of' : 'all of') + (g.kind === 'recommended' ? ' · recommended' : '')
    rf.push({
      id: box, type: 'route', position: { x: 0, y }, selectable: false, draggable: false,
      data: { label, kind: oneOf ? 'oneof' : 'allof' },
      style: { width: w, height: h },
    })
    let oy = LABEL_H
    g.options.forEach((opt, oi) => {
      if (opt.length === 1 || !oneOf) {
        opt.forEach((code, ci) => {
          rf.push(card(`${box}-${oi}-${ci}`, code, PAD + ci * (NODE_W + GAP), oy, box, {}))
        })
      } else {
        const sub = `${box}-${oi}`
        rf.push({
          id: sub, type: 'route', parentId: box, extent: 'parent', position: { x: PAD, y: oy },
          selectable: false, draggable: false,
          data: { label: 'all of these together', kind: 'allof' },
          style: { width: optW(opt), height: optH(opt) },
        })
        opt.forEach((code, ci) => {
          rf.push(card(`${sub}-${ci}`, code, PAD + ci * (NODE_W + GAP), LABEL_H, sub, {}))
        })
      }
      oy += optH(opt) + GAP
    })
    edges.push(edge(box, g.kind, g.options.length > 1 ? 'one of' : null))
    y += h + GAP * 2
  })

  const leftH = Math.max(y - GAP * 2, NODE_H)
  const fx = groups.length ? leftW + COL_GAP : 0
  const fy = leftH / 2 - NODE_H / 2
  rf.push({
    id: 'focus', type: 'course', position: { x: fx, y: fy }, draggable: false,
    data: { nodeId: id, role: 'selected', big: true },
  })

  if (showNext) {
    const next = [...new Set((dependentEdges.get(id) || []).map((e) => e.target))]
      .map((t) => nodeById.get(t))
      .filter(Boolean)
      .sort((a, b) => (a.step || 99) - (b.step || 99) || a.id.localeCompare(b.id, 'en', { numeric: true }))
    const cols = next.length > 8 ? 3 : next.length > 4 ? 2 : 1
    const rows = Math.ceil(next.length / cols)
    const nx = fx + NODE_W + COL_GAP
    const top = fy + NODE_H / 2 - (rows * (NODE_H + GAP) - GAP) / 2
    next.forEach((t, i) => {
      const nid = `n${i}`
      rf.push({
        id: nid, type: 'course', draggable: false,
        position: { x: nx + (i % cols) * (NODE_W + GAP), y: top + Math.floor(i / cols) * (NODE_H + GAP) },
        data: { nodeId: t.id, role: 'dependent' },
      })
      edges.push({ id: `e-${nid}`, source: 'focus', target: nid, className: 'edge-out', markerEnd: { type: 'arrowclosed' } })
    })
  }
  return { rf, edges }

  function card(nid, code, x, cy, parentId, extra) {
    const cid = idOf(code)
    return {
      id: nid, type: 'course', position: { x, y: cy }, draggable: false,
      ...(parentId ? { parentId, extent: 'parent' } : {}),
      data: cid ? { nodeId: cid, role: 'prereq', ...extra } : { missingCode: code, role: 'prereq', ...extra },
    }
  }
  function edge(source, kind, lbl) {
    return {
      id: `e-${source}`, source, target: 'focus',
      className: `edge-in type-${kind}${lbl ? ' alt' : ''}`,
      label: lbl || (kind === 'recommended' ? 'recommended' : undefined),
      markerEnd: { type: 'arrowclosed' },
    }
  }
}

function Inner({ id, subject, onFocus, onBack, colorMode }) {
  const [showNext, setShowNext] = useState(false)
  const { rf, edges } = useMemo(() => layout(id, showNext), [id, showNext])
  const flow = useReactFlow()
  const wrap = useRef(null)
  // Bounds from this focus layout's own content, with a margin (recomputed per course).
  const extent = useMemo(() => {
    let right = 0
    let bottom = 0
    for (const node of rf) {
      if (node.parentId) continue
      right = Math.max(right, node.position.x + (node.style?.width || NODE_W * 1.2))
      bottom = Math.max(bottom, node.position.y + (node.style?.height || NODE_H * 1.2))
    }
    const top = Math.min(0, ...rf.filter((node) => !node.parentId).map((node) => node.position.y))
    return [[-FOCUS_EDGE, top - FOCUS_EDGE], [right + FOCUS_EDGE, bottom + FOCUS_EDGE]]
  }, [rf])
  // The furthest you can zoom out is the fitted view of this course's layout (the same
  // padding and cap as the fit), so the graph never shrinks into empty space.
  const pane = usePaneSize(wrap)
  const minZoom = useMemo(() => {
    if (!pane.w || !pane.h) return 0.2
    const [[x0, y0], [x1, y1]] = extent
    const cw = x1 - x0 - 2 * FOCUS_EDGE
    const ch = y1 - y0 - 2 * FOCUS_EDGE
    const fit = Math.min(pane.w / (cw * (1 + FIT_PAD)), pane.h / (ch * (1 + FIT_PAD)))
    return Math.max(0.05, Math.min(FIT_MAX, fit))
  }, [pane, extent])
  useGentleCtrlZoom(wrap, flow, { minZoom, maxZoom: 2, extent })
  // Turning the tablet fits the course and its preparation to the new shape again.
  useAfterRotation(pane, () => true, () => flow.fitView({ padding: FIT_PAD, maxZoom: FIT_MAX, duration: 250 }))
  const scroll = scrollProps(useScrollMode())
  const n = nodeById.get(id)
  const hasPrereqs = rf.length > 1
  const nextCount = new Set((dependentEdges.get(id) || []).map((e) => e.target)).size

  // ⌘0 / Ctrl+0 fits this focus view again.
  useEffect(() => {
    const onKey = (e) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey) return
      if (e.target.closest?.('input, textarea, [contenteditable="true"]')) return
      // ⌘+ / ⌘− zoom the view instead of the page, within its zoom limits and edges.
      if (e.key === '=' || e.key === '+') { e.preventDefault(); flow.zoomIn({ duration: 150 }); return }
      if (e.key === '-' || e.key === '_') { e.preventDefault(); flow.zoomOut({ duration: 150 }); return }
      if (e.key !== '0' || e.shiftKey) return
      e.preventDefault()
      flow.fitView({ padding: FIT_PAD, maxZoom: FIT_MAX, duration: 250 })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [flow])

  useEffect(() => {
    const t = setTimeout(() => flow.fitView({ padding: FIT_PAD, maxZoom: FIT_MAX, duration: 250 }), 30)
    return () => clearTimeout(t)
  }, [rf, flow])

  return (
    <div className="focus-wrap">
      <div className="focus-bar">
        <button onClick={onBack}>← Back to the map</button>
        <span className="focus-title">Focus: <b>{n.codes[0] || n.title}</b> and what it needs</span>
        {nextCount > 0 && (
          <button className={showNext ? 'on' : ''} onClick={() => setShowNext(!showNext)}>
            {showNext ? 'Hide what comes next' : `Show what comes next (${nextCount})`}
          </button>
        )}
      </div>
      {!hasPrereqs && <p className="focus-note">No prerequisite courses are listed for this course.</p>}
      <ReactFlow
        ref={wrap}
        nodes={rf}
        edges={edges}
        nodeTypes={nodeTypes}
        colorMode={colorMode}
        {...scroll} // same setting as the subject map
        translateExtent={extent}
        onNodeClick={(_, node) => {
          if (node.type === 'course' && node.data.nodeId && node.id !== 'focus') onFocus(node.data.nodeId)
        }}
        nodesDraggable={false}
        nodesConnectable={false}
        minZoom={minZoom}
        maxZoom={2}
        fitView
        fitViewOptions={{ padding: FIT_PAD, maxZoom: FIT_MAX }}
      >
        <Background gap={24} size={1} />
        <Controls showInteractive={false}>
          <ScrollSwitch />
        </Controls>
      </ReactFlow>
    </div>
  )
}

export function FocusView(props) {
  return (
    <ReactFlowProvider>
      <Inner {...props} />
    </ReactFlowProvider>
  )
}
