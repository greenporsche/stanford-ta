// Development aid, only with ?debug in the address (e.g. http://host:5199/?debug#/cs):
// a small live readout of the page's zoom, size and orientation, to see what a tablet
// reports when it is turned. Never in production builds (App renders it only under DEV).
import { useEffect, useState } from 'react'

const BOTTOM = '(max-width: 760px), (orientation: portrait) and (any-pointer: coarse)' // as in sideSize.js
const size = (sel) => {
  const r = document.querySelector(sel)?.getBoundingClientRect()
  return r ? `${Math.round(r.width)}×${Math.round(r.height)}` : '—'
}

function read() {
  const vv = window.visualViewport
  return {
    layoutMode: window.matchMedia(BOTTOM).matches ? 'panel at bottom' : 'panel at side',
    portraitMq: window.matchMedia('(orientation: portrait)').matches ? 'portrait' : 'landscape',
    panel: size('.side'),
    content: `${document.documentElement.scrollWidth}×${document.documentElement.scrollHeight}`,
    map: size('main .map'),
    scale: vv ? vv.scale.toFixed(2) : 'n/a',
    layout: `${window.innerWidth}×${window.innerHeight}`,
    visual: vv ? `${Math.round(vv.width)}×${Math.round(vv.height)}` : 'n/a',
    orientation: screen.orientation?.type || (window.matchMedia('(orientation: portrait)').matches ? 'portrait (mq)' : 'landscape (mq)'),
  }
}

export function ViewportReadout() {
  const [info, setInfo] = useState(read)
  const [events, setEvents] = useState([])
  useEffect(() => {
    const note = (name) => () => {
      setInfo(read())
      setTimeout(() => setInfo(read()), 600) // again once the layout has settled
      setEvents((e) => [`${new Date().toLocaleTimeString()} ${name}`, ...e].slice(0, 5))
    }
    const off = []
    const on = (target, type) => {
      if (!target) return
      const h = note(type)
      target.addEventListener(type, h)
      off.push(() => target.removeEventListener(type, h))
    }
    on(window, 'resize')
    on(window, 'orientationchange')
    on(screen.orientation, 'change')
    on(window.visualViewport, 'resize')
    const tick = setInterval(() => setInfo(read()), 1000) // the panel and map appear after this mounts
    return () => { off.forEach((f) => f()); clearInterval(tick) }
  }, [])
  return (
    <div className="viewport-readout" aria-hidden="true">
      <div>zoom {info.scale} · page {info.layout} · visible {info.visual} · content {info.content}</div>
      <div>screen {screen.width}×{screen.height}</div>
      <div>device {info.orientation} · CSS {info.portraitMq} · {info.layoutMode}</div>
      <div>panel {info.panel} · map {info.map} · port {window.location.port}</div>
      {events.map((e, i) => <div key={i} className="muted">{e}</div>)}
    </div>
  )
}
