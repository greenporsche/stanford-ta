// The page's look: Paper, Dark paper, Calm or Night.
// A saved choice wins; otherwise Dark paper when the computer is in dark mode, Paper when
// it is not (and that follows the system setting live until the learner picks a look).
import { useEffect, useState } from 'react'

export const LOOKS = ['paper', 'dark-paper', 'calm', 'night']
export const LOOK_NAMES = { paper: 'Paper', 'dark-paper': 'Dark paper', calm: 'Calm', night: 'Night' }
// Background and accent of each look, for the menu's swatches.
export const LOOK_SWATCH = {
  paper: ['#f4efe6', '#1f6f78'],
  'dark-paper': ['#1d1915', '#7cc4c9'],
  calm: ['#f6f7f9', '#4f46e5'],
  night: ['#0d1117', '#7aa2ff'],
}
const DARK = new Set(['dark-paper', 'night'])

const KEY = 'stanfordta-look'
const media = window.matchMedia('(prefers-color-scheme: dark)')

function stored() {
  try {
    const v = localStorage.getItem(KEY)
    if (LOOKS.includes(v)) return v
    // An earlier light/dark choice carries over: light -> Paper, dark -> Dark paper.
    const old = localStorage.getItem('stanfordta-theme')
    return old === 'dark' ? 'dark-paper' : old === 'light' ? 'paper' : null
  } catch {
    return null
  }
}
const systemLook = () => (media.matches ? 'dark-paper' : 'paper')
const apply = (look) => { document.documentElement.dataset.look = look }
apply(stored() || systemLook()) // before the first render, so the page doesn't flash

export function useLook() {
  const [choice, setChoice] = useState(stored)
  const [system, setSystem] = useState(systemLook)
  useEffect(() => {
    const on = () => setSystem(systemLook())
    media.addEventListener('change', on)
    return () => media.removeEventListener('change', on)
  }, [])
  const look = choice || system
  useEffect(() => apply(look), [look])
  const choose = (next) => {
    setChoice(next)
    try { localStorage.setItem(KEY, next) } catch { /* not remembered; still applied */ }
  }
  return { look, choose, colorMode: DARK.has(look) ? 'dark' : 'light' }
}
