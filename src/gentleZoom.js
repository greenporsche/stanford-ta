// With scroll set to move the map, zoom is pinch or Ctrl/⌘ + wheel. On macOS, React Flow
// treats any Ctrl + wheel as a trackpad pinch and multiplies it tenfold
// (@xyflow/system: `ctrlKey && isMacOs() ? 10 : 1`), so one notch of a mouse wheel with
// Ctrl held jumps about 4x there. Elsewhere a Ctrl notch is already about 1.15x.
// This catches whole-notch Ctrl + wheel events and zooms one fixed 1.2x step around the
// pointer instead, on every platform so the step is the same everywhere.
//
// Limits: "whole notch" is a heuristic (line-mode deltas, or |deltaY| >= 50 pixels), not
// a device check; browsers do not say whether a wheel event came from a mouse or a
// trackpad. Ordinary pinch steps are small and pass through to React Flow unchanged, but
// an unusually large pinch step would take the fixed 1.2x path. Smoothness is verified
// by hand with a real mouse and trackpad, not by synthetic events.
import { useEffect, useRef, useState } from 'react'

const STEP = 1.2

// Keeps a viewport inside a translateExtent [[x0, y0], [x1, y1]] for a pane of w x h pixels.
// React Flow applies the extent to gestures only; programmatic moves (setCenter,
// setViewport) need this. When the content is smaller than the pane, it is centred.
export function clampViewport({ x, y, zoom }, extent, w, h) {
  if (!extent) return { x, y, zoom }
  const [[x0, y0], [x1, y1]] = extent
  const clamp = (v, lo, hi) => (lo > hi ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v)))
  return { x: clamp(x, w - x1 * zoom, -x0 * zoom), y: clamp(y, h - y1 * zoom, -y0 * zoom), zoom }
}

export function useGentleCtrlZoom(ref, flow, { minZoom = 0.08, maxZoom = 2, extent = null } = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onWheel = (e) => {
      if (!e.ctrlKey) return
      const notch = e.deltaMode === 1 || Math.abs(e.deltaY) >= 50
      if (!notch) return // a trackpad pinch: leave it to React Flow
      e.preventDefault()
      e.stopPropagation()
      const { x, y, zoom } = flow.getViewport()
      const next = Math.min(maxZoom, Math.max(minZoom, zoom * (e.deltaY < 0 ? STEP : 1 / STEP)))
      const r = el.getBoundingClientRect()
      const px = e.clientX - r.left
      const py = e.clientY - r.top
      // Keep the point under the pointer where it is, within the map's edges.
      flow.setViewport(clampViewport({ x: px - ((px - x) * next) / zoom, y: py - ((py - y) * next) / zoom, zoom: next }, extent, r.width, r.height))
    }
    el.addEventListener('wheel', onWheel, { capture: true, passive: false })
    return () => el.removeEventListener('wheel', onWheel, { capture: true })
  }, [ref, flow, minZoom, maxZoom, extent])
}

// The live size of an element (the map pane), updated when the window or sidebar changes it.
export function usePaneSize(ref) {
  const [size, setSize] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const r = el.getBoundingClientRect()
      setSize((s) => (s.w === r.width && s.h === r.height ? s : { w: r.width, h: r.height }))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return size
}

// Turning a tablet (portrait <-> landscape) changes the pane's shape, but the map keeps its
// old zoom and position, leaving a crop sized for the old orientation. This runs
// `capture()` the moment the device turns (the view and pane are still the old ones),
// then, once the pane has stopped changing, `apply(captured)` once. Window and panel
// resizes do not trigger it, so dragging the panel edge stays smooth.
// The turn is the device's Screen Orientation event where the browser has it, plus the
// older iOS `orientationchange`; only without either does the viewport's (orientation)
// media query stand in (it also flips when a desktop window changes shape).
const portraitQuery = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(orientation: portrait)') : null
function onDeviceTurn(handler) {
  const so = typeof screen !== 'undefined' ? screen.orientation : null
  const legacy = typeof window !== 'undefined' && 'onorientationchange' in window
  if (so) so.addEventListener('change', handler)
  if (legacy) window.addEventListener('orientationchange', handler)
  if (!so && !legacy) portraitQuery?.addEventListener('change', handler)
  return () => {
    so?.removeEventListener('change', handler)
    if (legacy) window.removeEventListener('orientationchange', handler)
    portraitQuery?.removeEventListener('change', handler)
  }
}
export function useAfterRotation(pane, capture, apply) {
  const latest = useRef({ pane, capture, apply })
  useEffect(() => { latest.current = { pane, capture, apply } })
  const pending = useRef(null) // what capture() returned, while a refit is waiting
  const timer = useRef(null)
  const run = () => {
    const captured = pending.current
    pending.current = null
    if (captured) latest.current.apply(captured.value)
  }
  useEffect(() => {
    const onTurn = () => {
      // Both turn events can fire for one turn: capture only the first, while the view is old.
      if (!pending.current) pending.current = { value: latest.current.capture(latest.current.pane) }
      clearTimeout(timer.current)
      timer.current = setTimeout(run, 500) // in case the pane size never reports a change
    }
    const off = onDeviceTurn(onTurn)
    return () => { off(); clearTimeout(timer.current) }
  }, [])
  // While a refit is waiting, each pane change restarts a short settle timer.
  useEffect(() => {
    if (!pending.current) return
    clearTimeout(timer.current)
    timer.current = setTimeout(run, 200)
  }, [pane.w, pane.h])
}
