// Card images for blocks and templates: each one mounted at 1280px in the built site, in light
// and dark, saved as apps/site/public/shots/<slug>-<scheme>.webp (1280x720).
//
//   pnpm shots            only what changed since the last run (sources hashed in manifest.json)
//   pnpm shots --all      everything
//   pnpm shots hero-product pricing-cards   just these
//
// Needs a built site (`pnpm build:site`); run it again and rebuild after a block or template changes.
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import puppeteer from 'puppeteer-core'
import { buildCatalog } from '../apps/site/catalog.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const DIST = join(ROOT, 'apps/site/dist')
const OUT = join(ROOT, 'apps/site/public/shots')
const MANIFEST = join(OUT, 'manifest.json')
const W = 1280
const H = 720
const SCHEMES = ['light', 'dark']

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('No built site: run `pnpm build:site` first.')
  process.exit(1)
}

const args = process.argv.slice(2)
const all = args.includes('--all')
const only = args.filter((a) => !a.startsWith('--'))

// Everything a card's picture depends on: the spec folder, its core file, the template content,
// and the theme.
const files = (dir) => (existsSync(dir) ? readdirSync(dir, { recursive: true }).map((f) => join(dir, f)).filter((f) => statSync(f).isFile()) : [])
const themeFiles = files(join(ROOT, 'packages/theme/src')).sort()
const hashOf = (slug) => {
  const h = createHash('sha1')
  for (const f of [
    ...files(join(ROOT, 'registry', slug)).sort(),
    ...files(join(ROOT, 'registry/pro', slug)).sort(),
    join(ROOT, 'packages/core/src/blocks', `${slug}.ts`),
    join(ROOT, 'registry/template-content', `${slug}.ts`),
    join(ROOT, 'registry/templates.mjs'),
    ...themeFiles,
  ]) if (existsSync(f)) h.update(f).update(readFileSync(f))
  return h.digest('hex').slice(0, 16)
}

const catalog = await buildCatalog()
const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {}
const entries = catalog.filter((e) => e.kind === 'block' || e.kind === 'template')
const todo = entries.filter((e) => {
  if (only.length) return only.includes(e.slug)
  if (all) return true
  return manifest[e.slug] !== hashOf(e.slug) || SCHEMES.some((s) => !existsSync(join(OUT, `${e.slug}-${s}.webp`)))
})
if (!todo.length) {
  console.log(`Card images up to date (${entries.length}).`)
  process.exit(0)
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.wasm': 'application/wasm' }
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '')
  let file = join(DIST, path.endsWith('/') ? `${path}index.html` : path)
  if (!existsSync(file)) file = join(DIST, 'index.html')
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
  res.end(await readFile(file))
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const base = `http://127.0.0.1:${server.address().port}/`

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--hide-scrollbars', '--font-render-hinting=none'],
})
const page = await browser.newPage()
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 })
await mkdir(OUT, { recursive: true })

for (const scheme of SCHEMES) {
  await page.evaluateOnNewDocument((s) => localStorage.setItem('uv-theme', s), scheme)
  await page.goto(`${base}installation/`, { waitUntil: 'networkidle0' })
  await page.evaluate((s) => { document.documentElement.dataset.theme = s }, scheme)
  for (const e of todo) {
    // The content's box: visible descendants a few levels down (a block's wrapper is often wider
    // than what it draws).
    await page.evaluate(async (slug) => {
      await window.__uvShot(slug)
      await document.fonts.ready
      await new Promise((r) => setTimeout(r, 1800)) // entrance motion settles
    }, e.slug)
    const measure = () => page.evaluate(() => {
      scrollTo(0, 0)
      const frame = document.querySelector('#uv-shot .frame')
      const f = frame.getBoundingClientRect()
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
      const walk = (el, depth) => {
        for (const c of el.children) {
          const r = c.getBoundingClientRect()
          const cs = getComputedStyle(c)
          if (r.width < 2 || r.height < 2 || cs.visibility === 'hidden' || cs.position === 'fixed') continue
          const leaf = depth >= 5 || !c.children.length || r.width < f.width - 4
          if (leaf) { x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom) }
          else walk(c, depth + 1)
        }
      }
      walk(frame, 0)
      if (x0 === Infinity) return { x: 0, y: 0, w: f.width, h: f.height }
      return { x: Math.max(0, x0), y: Math.max(0, y0), w: Math.min(1280, x1) - Math.max(0, x0), h: y1 - Math.max(0, y0) }
    })
    let box = await measure()
    // A short block is moved down to the middle of the 1280x720 view, so its window stays on screen.
    if (e.kind === 'block' && box.h < H - 112 && box.y + box.h / 2 < H / 2) {
      await page.evaluate((d) => { document.querySelector('#uv-shot').style.paddingTop = `${d}px` }, Math.round(H / 2 - (box.y + box.h / 2)))
      await new Promise((r) => setTimeout(r, 300))
      box = await measure()
    }
    if (process.env.SHOTS_DEBUG) console.log(e.slug, box)
    let clip
    if (e.kind === 'template') clip = { x: 0, y: 0, width: W, height: H, scale: 1 }
    else {
      // A 16:9 window around the content with room to breathe, never more than 2x zoom; a tall
      // block shows its top.
      const pad = 56
      let w = Math.max(640, box.w + pad * 2, (box.h + pad * 2) * (16 / 9))
      w = Math.min(W, w)
      const h = w * (9 / 16)
      const cx = box.x + box.w / 2
      const x = Math.min(Math.max(0, cx - w / 2), W - w)
      const y = Math.min(H - h, box.h + pad * 2 > h ? Math.max(0, box.y - pad) : Math.max(0, box.y + box.h / 2 - h / 2))
      clip = { x, y, width: w, height: h, scale: W / w }
    }
    await page.screenshot({ path: join(OUT, `${e.slug}-${scheme}.webp`), type: 'webp', quality: 82, clip })
    process.stdout.write(`${e.slug}-${scheme} `)
  }
}
for (const e of todo) manifest[e.slug] = hashOf(e.slug)
await writeFile(`${MANIFEST}.tmp`, `${JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 2)}\n`)
await rename(`${MANIFEST}.tmp`, MANIFEST)
await browser.close()
server.close()
console.log(`\n${todo.length} card image pairs written.`)
