// Runs after `vite build`. Fails the build if the output contains anything from the
// development-only evaluation data: the file itself, its field names, or its section label.
// That data must never reach the public site, even when the build runs on a machine
// that has src/local/evaluations.json.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const DIST = 'dist'
const FORBIDDEN = [
  'evaluations.json',
  'rating_breakdown',
  'quality_pct',
  'quality_n',
  'rank_scope',
  'Local evaluation data',
  // Full catalogue records (development only): staff IDs, registrar fields, enrolment counts.
  'explore-courses.json',
  'offering-history.json',
  'families.json',
  'sunet',
  'numEnrolled',
]
// More words to keep out of the public site can be listed, one per line, in the git-ignored
// scripts/local-forbidden.txt (for names that should not appear in this repo either).
try {
  for (const w of readFileSync('scripts/local-forbidden.txt', 'utf8').split('\n')) if (w.trim()) FORBIDDEN.push(w.trim())
} catch { /* no local list */ }

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) yield* files(p)
    else yield p
  }
}

const hits = []
for (const f of files(DIST)) {
  const text = readFileSync(f, 'latin1').toLowerCase()
  for (const word of FORBIDDEN) if (text.includes(word.toLowerCase())) hits.push(`${f}: contains "${word}"`)
}
if (hits.length) {
  console.error('Public build check FAILED: development-only data found in the output.')
  for (const h of hits) console.error('  ' + h)
  process.exit(1)
}
console.log(`Public build check passed: no development-only data in ${DIST}/.`)
