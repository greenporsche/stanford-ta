// A resizable course panel. Beside the map, its width is dragged by the left edge; under
// the map (phones, and tablets held upright), its height is dragged by the top edge.
// The two sizes are remembered separately, so turning a tablet does not carry one into
// the other. Double-clicking the grip goes back to the default size.
//
// Both sizes are handed to CSS as variables (--side-w, --side-h) and styles.css decides
// which applies, with the same media query that moves the panel. So turning a tablet
// switches the layout in CSS alone, and a late or missed turn event in a script can't
// leave the old size in place.
import { useCallback, useState, useSyncExternalStore } from 'react'

// Must match the bottom-layout media query in styles.css.
const BOTTOM = '(max-width: 760px), (orientation: portrait) and (any-pointer: coarse)'
const bottomQuery = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(BOTTOM) : null

const isBottom = () => Boolean(bottomQuery?.matches)

// For labels only; drags and keys read the layout live (isBottom) when they happen.
export function useBottomLayout() {
  return useSyncExternalStore(
    (l) => {
      bottomQuery?.addEventListener('change', l)
      window.addEventListener('resize', l)
      screen.orientation?.addEventListener('change', l)
      return () => {
        bottomQuery?.removeEventListener('change', l)
        window.removeEventListener('resize', l)
        screen.orientation?.removeEventListener('change', l)
      }
    },
    isBottom,
  )
}

const WIDTH = { key: 'stanfordta-side-width', min: 300, max: 720, step: 20 } // pixels
const HEIGHT = { key: 'stanfordta-side-height', min: 0.25, max: 0.8, step: 0.05 } // share of the area under the top bar

const clamp = (v, lim) => Math.min(lim.max, Math.max(lim.min, v))
function stored(lim) {
  try {
    const v = parseFloat(localStorage.getItem(lim.key))
    return Number.isFinite(v) ? clamp(v, lim) : null
  } catch {
    return null
  }
}
function remember(lim, v) {
  try { v == null ? localStorage.removeItem(lim.key) : localStorage.setItem(lim.key, String(v)) } catch { /* not remembered */ }
}

// mainRef: the <main> element holding the map and the panel (the panel sits at its right or bottom).
export function useSideSize(mainRef) {
  const bottom = useBottomLayout()
  const [width, setWidth] = useState(() => stored(WIDTH))
  const [height, setHeight] = useState(() => stored(HEIGHT))

  // The saved size is a preference; what shows is also limited by the room there is now
  // (styles.css), so a smaller window or a turned tablet never squeezes the map.
  const apply = useCallback((v, atBottom = isBottom()) => {
    const lim = atBottom ? HEIGHT : WIDTH
    const next = v == null ? null : clamp(v, lim)
    ;(atBottom ? setHeight : setWidth)(next)
    remember(lim, next)
  }, [])

  // The size the pointer at (x, y) asks for, in the layout showing now.
  const fromPointer = (x, y, atBottom) => {
    const box = mainRef.current?.getBoundingClientRect()
    if (!box) return null
    return atBottom ? (box.bottom - y) / box.height : box.right - x
  }

  const onPointerDown = (e) => {
    if (e.button !== 0) return
    e.preventDefault()
    const grip = e.currentTarget
    grip.setPointerCapture(e.pointerId)
    document.documentElement.classList.add('resizing-side')
    const atBottom = isBottom()
    const move = (ev) => {
      const v = fromPointer(ev.clientX, ev.clientY, atBottom)
      if (v != null) apply(v, atBottom)
    }
    const up = () => {
      grip.removeEventListener('pointermove', move)
      grip.removeEventListener('pointerup', up)
      grip.removeEventListener('pointercancel', up)
      document.documentElement.classList.remove('resizing-side')
    }
    grip.addEventListener('pointermove', move)
    grip.addEventListener('pointerup', up)
    grip.addEventListener('pointercancel', up)
  }

  // Keyboard: arrows grow or shrink the panel (toward the map grows it); Home resets.
  const onKeyDown = (e) => {
    const atBottom = isBottom()
    const current = (atBottom ? height : width) ?? (atBottom ? 0.55 : 400)
    const grow = atBottom ? { ArrowUp: 1, ArrowDown: -1 } : { ArrowLeft: 1, ArrowRight: -1 }
    if (e.key in grow) {
      e.preventDefault()
      apply(current + grow[e.key] * (atBottom ? HEIGHT : WIDTH).step, atBottom)
    } else if (e.key === 'Home') {
      e.preventDefault()
      apply(null)
    }
  }

  const label = bottom ? 'Resize the course panel (drag up or down)' : 'Resize the course panel (drag left or right)'
  return {
    bottom,
    // Both preferences, as CSS variables; styles.css picks the one for the layout showing
    // and limits it by the live room (the map always keeps 240px).
    style: { '--side-w': `${width ?? 400}px`, ...(height != null && { '--side-h': `${height * 100}%` }) },
    className: height != null ? 'has-height' : '',
    grip: {
      role: 'separator',
      tabIndex: 0,
      'aria-orientation': bottom ? 'horizontal' : 'vertical',
      'aria-label': label,
      title: `${label}. Double-click to reset.`,
      onPointerDown,
      onKeyDown,
      onDoubleClick: () => apply(null),
    },
  }
}
