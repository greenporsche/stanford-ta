// What the mouse wheel / two-finger scroll does on the maps: 'move' (default) or 'zoom'.
// One setting shared by the subject maps, Focus and the map key; remembered in this
// browser when storage is available.
import { useSyncExternalStore } from 'react'

const KEY = 'stanfordta-scroll'
const listeners = new Set()

function read() {
  try {
    return localStorage.getItem(KEY) === 'zoom' ? 'zoom' : 'move'
  } catch {
    return 'move'
  }
}
let mode = read()

export function setScrollMode(next) {
  mode = next
  try { localStorage.setItem(KEY, next) } catch { /* not remembered; still applied */ }
  listeners.forEach((l) => l())
}

// Touch-only devices (phones, tablets with no mouse or trackpad attached): there is no wheel
// to configure, since dragging moves the map and pinching zooms, so the setting and its button
// are left out. Attaching a mouse or trackpad brings them back.
const finePointer = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(any-pointer: fine)') : null
export function useTouchOnly() {
  return useSyncExternalStore(
    (l) => { finePointer?.addEventListener('change', l); return () => finePointer?.removeEventListener('change', l) },
    () => Boolean(finePointer && !finePointer.matches),
  )
}

export function useScrollMode() {
  const chosen = useSyncExternalStore(
    (l) => { listeners.add(l); return () => listeners.delete(l) },
    () => mode,
  )
  return useTouchOnly() ? 'move' : chosen
}

// React Flow props for the chosen mode.
//   move: scroll/swipe moves the map; pinch or Ctrl/⌘ + scroll zooms.
//   zoom: scroll zooms; holding Space or Alt (Option) makes scroll move the map.
export function scrollProps(m) {
  return m === 'zoom'
    ? { panOnScroll: false, zoomOnScroll: true, panActivationKeyCode: ['Space', 'Alt'] }
    : { panOnScroll: true, zoomOnScroll: true }
}
