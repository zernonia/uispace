// Measures the before and after screens of the Polish page with the skill's own script, and keeps
// the counts and the real report it prints: node scripts/polish.mjs, after a change to a screen in
// apps/site/public/polish or to skills/uispace-polish/scripts/measure.mjs.
import { createServer } from 'node:http'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { extname, join } from 'node:path'
import { promisify } from 'node:util'
import { execFile } from 'node:child_process'

const root = join(import.meta.dirname, '..')
const pub = join(root, 'apps/site/public')
const TYPES = { '.html': 'text/html', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }
const server = createServer((q, r) => {
  try { const p = new URL(q.url, 'http://x').pathname; const data = readFileSync(join(pub, p)); r.setHeader('content-type', TYPES[extname(p)] ?? 'application/octet-stream'); r.end(data) } catch { r.statusCode = 404; r.end() }
})
await new Promise((ok) => server.listen(0, ok))
const at = `http://localhost:${server.address().port}`
const out = mkdtempSync(join(tmpdir(), 'polish-'))
const data = {}
for (const w of ['before', 'after']) {
  await promisify(execFile)('node', [join(root, 'skills/uispace-polish/scripts/measure.mjs'), ...['team', 'orders', 'checkout'].map((s) => `${at}/polish/${s}/${w}.html`), `--out=${out}`, `--name=${w}`], { cwd: root, maxBuffer: 1e7 })
  for (const p of JSON.parse(readFileSync(join(out, `${w}.json`), 'utf8'))) {
    const s = p.url.split('/').at(-2)
    data[s] ??= {}
    data[s][w] = { high: 0, medium: 0, low: 0 }
    for (const f of p.found) data[s][w][f.level]++
    if (w === 'before') data[s].found = p.found.map((f) => [f.level, f.what, f.where])
  }
}
server.close()
writeFileSync(join(root, 'apps/site/data/polish.json'), JSON.stringify(data, null, 1) + '\n')
for (const [s, d] of Object.entries(data)) console.log(s, JSON.stringify(d.before), '→', JSON.stringify(d.after))
