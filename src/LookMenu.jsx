// One button for the four looks: it opens a small menu; the current look is marked.
import { useEffect, useRef, useState } from 'react'
import { LOOKS, LOOK_NAMES, LOOK_SWATCH } from './theme.js'

export function LookMenu({ look, onChoose }) {
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  const menu = useRef(null)
  const close = () => {
    setOpen(false)
    button.current?.focus()
  }

  // A click anywhere else closes the menu.
  useEffect(() => {
    if (!open) return
    const outside = (e) => {
      if (!menu.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  return (
    <div className="look-menu" ref={menu} onKeyDown={(e) => e.key === 'Escape' && open && close()}>
      <button
        ref={button}
        type="button"
        className="look-button"
        aria-expanded={open}
        aria-controls="looks"
        aria-label={`Look: ${LOOK_NAMES[look]}`}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="10" r="6.5" />
          <path className="fill" d="M10 3.5a6.5 6.5 0 0 1 0 13z" />
        </svg>
        {LOOK_NAMES[look]}
      </button>
      {open && (
        <ul id="looks" className="look-list" aria-label="Look">
          {LOOKS.map((l) => (
            <li key={l}>
              <button
                type="button"
                aria-pressed={look === l}
                onClick={() => {
                  onChoose(l)
                  close()
                }}
              >
                <span
                  className="look-swatch"
                  style={{ background: `linear-gradient(135deg, ${LOOK_SWATCH[l][0]} 50%, ${LOOK_SWATCH[l][1]} 50%)` }}
                />
                {LOOK_NAMES[l]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
