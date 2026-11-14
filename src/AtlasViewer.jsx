import { useEffect, useMemo, useRef } from 'react'
import { marked } from 'marked'
import readme from '../atlas/README.md?raw'
import ai from '../atlas/ai-courses.md?raw'
import math from '../atlas/math-courses.md?raw'
import cs from '../atlas/cs-courses.md?raw'
import { nodes, nodeById, label, STREAMS, STREAM_ORDER, STREAM_COLOR, STREAM_SHORT } from './data.js'
import { go } from './nav.js'
import { LookMenu } from './LookMenu.jsx'

const FILES = { 'README.md': readme, 'ai-courses.md': ai, 'math-courses.md': math, 'cs-courses.md': cs }
// Each subject's atlas note, for the subject switcher (same place and look as on the map).
const SUBJECT_FILE = { math: 'math-courses.md', cs: 'cs-courses.md', ai: 'ai-courses.md' }

const TITLES = { 'README.md': 'About the atlas', 'ai-courses.md': 'AI courses', 'math-courses.md': 'Mathematics courses', 'cs-courses.md': 'CS courses' }

// note file + anchor -> course node id, for "Show on map".
const nodeByAnchor = new Map()
for (const n of nodes) for (const m of n.memberships) nodeByAnchor.set(`${m.note}#${m.anchor}`, n.id)

export function AtlasViewer({ file, anchor, look, onChooseLook }) {
  const ref = useRef(null)
  const html = useMemo(() => marked.parse(FILES[file] || `File not found: ${file}`), [file])
  const courseId = nodeByAnchor.get(`${file}#${anchor}`)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.querySelectorAll('a[href^="http"]').forEach((a) => {
      a.target = '_blank'
      a.rel = 'noreferrer'
    })
    // Atlas entries are numbered items (a name line, then a nested list of details). Safari
    // (iPad) draws the item's number beside the nested list instead of the name line, so these
    // entries draw their own number, in front of the name line (.entry-head, styles.css).
    el.querySelectorAll('ol').forEach((ol) => {
      const first = Number(ol.getAttribute('start') || 1)
      ;[...ol.children].filter((x) => x.tagName === 'LI').forEach((li, i) => {
        const nested = [...li.children].find((c) => c.tagName === 'UL' || c.tagName === 'OL')
        if (!nested || li.classList.contains('numbered-entry')) return
        const lead = []
        for (let n = li.firstChild; n && n !== nested; n = n.nextSibling) lead.push(n)
        const real = lead.filter((n) => n.nodeType === 1 || n.textContent.trim())
        if (!real.length) return
        let head = real.length === 1 && real[0].tagName === 'P' ? real[0] : null // loose list: <p>name</p>
        if (!head) {
          head = document.createElement('div')
          lead.forEach((n) => head.appendChild(n))
          li.insertBefore(head, nested)
        }
        head.classList.add('entry-head')
        head.dataset.n = `${first + i}.`
        li.classList.add('numbered-entry')
      })
    })
    el.querySelectorAll('.hit').forEach((x) => x.classList.remove('hit'))
    const target = anchor && (findEntry(el, anchor) || el.querySelector(`[id="${CSS.escape(anchor)}"]`))
    if (target) {
      const li = target.closest('li') || target
      li.classList.add('hit')
      li.scrollIntoView({ block: 'start' })
    } else {
      el.scrollTop = 0
    }
  }, [html, anchor])

  // Keep links between the atlas files inside the viewer.
  const onClick = (e) => {
    const a = e.target.closest('a')
    if (!a) return
    const href = a.getAttribute('href') || ''
    const m = href.match(/^([\w-]+\.md)?(?:#([\w-]+))?$/)
    if (m && (m[1] || m[2])) {
      e.preventDefault()
      go(`atlas/${m[1] || file}/${m[2] || ''}`)
    }
  }

  return (
    <div className="atlas" role="dialog" aria-label={TITLES[file] || file}>
      <div className="atlas-bar">
        <button onClick={() => go(courseId ? `course/${courseId}` : '')}>← Back to the map</button>
        {courseId && <button className="primary" onClick={() => go(`course/${courseId}`)}>Show {label(nodeById.get(courseId))} on the map</button>}
        <div className="atlas-right">
          <nav className="filters segmented" aria-label="Subject">
            {STREAM_ORDER.filter((s) => SUBJECT_FILE[s]).map((s) => (
              <button
                key={s}
                className={SUBJECT_FILE[s] === file ? 'on' : ''}
                style={{ '--stream': STREAM_COLOR[s] }}
                onClick={() => go(`atlas/${SUBJECT_FILE[s]}/`)}
                aria-label={`${STREAMS[s]} courses`}
                title={`${STREAMS[s]} courses`}
              >
                <span className="dot" /> <span className="full-name">{STREAMS[s]}</span>
                <span className="short-name" aria-hidden="true">{STREAM_SHORT[s] || STREAMS[s]}</span>
              </button>
            ))}
          </nav>
          {/* Same corner as on the map: the atlas link (here: About the atlas) and the look. */}
          <div className="top-right">
            <button
              className={`atlas-link${file === 'README.md' ? ' current' : ''}`}
              onClick={() => go('atlas/README.md/')}
              aria-current={file === 'README.md' ? 'page' : undefined}
              aria-label="About the atlas"
              title="About the atlas"
            >
              Atlas ↗
            </button>
            {look && <LookMenu look={look} onChoose={onChooseLook} />}
          </div>
        </div>
      </div>
      <article ref={ref} className="atlas-body" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  )
}

// "entry-N": the Nth entry of the list, for entries without a course anchor.
// Entries are items of ordered lists that carry a numbered start; the item must
// also hold the entry's own text, which rules out other numbered lists.
function findEntry(root, anchor) {
  const m = anchor.match(/^entry-(\d+)$/)
  if (!m) return null
  const want = Number(m[1])
  for (const ol of root.querySelectorAll('ol')) {
    const start = Number(ol.getAttribute('start') || 1)
    const items = [...ol.children].filter((x) => x.tagName === 'LI')
    const li = items[want - start]
    if (li && li.querySelector('ul') && /Unplaced|Step \d/.test(li.textContent)) return li
  }
  return null
}
