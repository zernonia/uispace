// Share pictures (Open Graph / X cards): one 1200x630 JPEG per page of the site, saved to
// apps/site/public/og. A component's picture is its name, what it is and its card image
// (apps/site/public/shots); a docs page's is its title and description. They are drawn in the
// built site's own page, so the colours, type and marks are the site's tokens.
//
//   pnpm og            only what changed since the last run (inputs hashed in manifest.json)
//   pnpm og --all      everything
//   pnpm og tabs page-agents   just these
//
// Needs a built site (`pnpm build:site`) and, for a component, its card image (`pnpm shots`).
// The site's build points each page's og:image at its file here (apps/site/src/seo.ts).
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import puppeteer from 'puppeteer-core'
import { buildCatalog } from '../apps/site/catalog.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const DIST = join(ROOT, 'apps/site/dist')
const SHOTS = join(ROOT, 'apps/site/public/shots')
const OUT = join(ROOT, 'apps/site/public/og')
const MANIFEST = join(OUT, 'manifest.json')
const VERSION = 'v5' // bump to redraw everything after a change to the drawing below

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('No built site: run `pnpm build:site` first.')
  process.exit(1)
}

const args = process.argv.slice(2)
const all = args.includes('--all')
const only = args.filter((a) => !a.startsWith('--'))

const KIND = { primitive: 'Primitive', ui: 'UI component', animated: 'Motion component', chart: 'Chart', map: 'Map', block: 'Block', template: 'Page template', three: 'Three.js scene', webgl: 'WebGL scene' }

// The pages: the site's build writes them here (title and description as in each page's head).
const pages = JSON.parse(readFileSync(join(DIST, 'og-pages.json'), 'utf8'))
const catalog = await buildCatalog()
const bySlug = new Map(catalog.map((c) => [c.slug, c]))

/** What a picture is drawn from, so only changed ones are redrawn. */
const cards = pages.map((p) => {
  const e = p.slug ? bySlug.get(p.slug) : null
  const shot = e && existsSync(join(SHOTS, `${e.slug}-light.webp`)) ? join(SHOTS, `${e.slug}-light.webp`) : null
  const h = createHash('sha1').update(VERSION).update(JSON.stringify([p.id, p.picture ?? p.description, p.label, p.kind, e?.kind]))
  if (shot) h.update(readFileSync(shot))
  return { ...p, e, shot, hash: h.digest('hex').slice(0, 16) }
})

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {}
const todo = cards.filter((c) => (only.length ? only.includes(c.id) : all || manifest[c.id] !== c.hash || !existsSync(join(OUT, `${c.id}.jpg`))))
if (!todo.length) {
  console.log(`Share pictures up to date (${cards.length}).`)
  process.exit(0)
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg' }
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '')
  let file = join(DIST, path.endsWith('/') ? `${path}index.html` : path)
  if (!existsSync(file)) file = join(DIST, 'index.html')
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
  res.end(await readFile(file))
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const base = `http://127.0.0.1:${server.address().port}/`

// Geist is the first font the site asks for (--sans); the picture is drawn in it wherever it runs.
const fonts = join(ROOT, 'node_modules/geist/dist/fonts/geist-sans')
const face = (weight, file) => `@font-face{font-family:'Geist';font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(join(fonts, file)).toString('base64')}) format('woff2')}`
const FONT = [face(400, 'Geist-Regular.woff2'), face(500, 'Geist-Medium.woff2'), face(600, 'Geist-SemiBold.woff2'), face(700, 'Geist-Bold.woff2')].join('')

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox', '--hide-scrollbars', '--font-render-hinting=none'] })
const page = await browser.newPage()
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 })
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }])
await page.goto(base, { waitUntil: 'networkidle0' })

// The site's page, emptied: its stylesheet and tokens stay, and the picture is drawn in its place.
await page.evaluate((font) => {
  const html = document.documentElement
  html.dataset.theme = 'light'
  const brand = document.querySelector('#side .brand')?.innerHTML ?? 'uispace'
  const marks = [...document.querySelectorAll('ui-select-item[data-fw] .fw-logo')].slice(0, 6).map((x) => x.outerHTML).join('')
  const style = document.createElement('style')
  style.textContent = `${font}
    html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: var(--bg); }
    #og { position: fixed; inset: 0; z-index: 99999; display: grid; grid-template-columns: minmax(0, 1fr) auto; background: var(--bg); color: var(--text); font-family: var(--sans); }
    #og .og-text { display: flex; flex-direction: column; padding: 56px 24px 52px 64px; min-width: 0; }
    #og .og-brand { display: flex; align-items: center; gap: 14px; font-size: 30px; font-weight: 600; letter-spacing: -0.02em; }
    #og .og-brand svg { width: 40px; height: 40px; color: var(--accent); }
    #og .og-kind { align-self: flex-start; margin-top: auto; padding: 8px 16px; border-radius: 999px; background: var(--accent-soft); color: var(--accent-ink); font-size: 22px; font-weight: 500; }
    #og h1 { margin: 18px 0 0; font-size: var(--og-title, 72px); line-height: 1.04; font-weight: 700; letter-spacing: -0.035em; text-wrap: balance; }
    #og p { margin: 20px 0 0; font-size: 27px; line-height: 1.38; color: var(--dim); display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; max-width: 30em; }
    #og .og-fws { display: flex; align-items: center; gap: 12px; margin-top: 34px; font-size: 22px; color: var(--faint); }
    #og .og-fws .fw-logo { width: 34px; height: 34px; }
    #og .og-fws .fw-logo svg { width: 100%; height: 100%; filter: none; }
    #og .og-art { width: 520px; margin: 40px 40px 40px 0; border-radius: 28px; background: var(--panel); border: 1px solid var(--line); display: grid; place-items: center; overflow: hidden; }
    #og .og-art img { display: block; max-width: 440px; max-height: 470px; }
    /* A block or page: the whole of it, edge to edge. */
    #og .og-art.page img { max-width: none; max-height: none; width: 100%; }
    #og.wide { grid-template-columns: 1fr; }
    #og.wide .og-text { padding-right: 64px; }
    #og.wide h1 { --og-title: 92px; }
    #og.wide p { font-size: 32px; max-width: 28em; }`
  document.head.append(style)
  window.__og = { brand, marks }
}, FONT)
await page.evaluate(() => document.fonts.load('700 72px Geist'))

await mkdir(OUT, { recursive: true })
let n = 0
for (const c of todo) {
  const img = c.shot ? `data:image/webp;base64,${readFileSync(c.shot).toString('base64')}` : ''
  await page.evaluate(async (c, img, label) => {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
    document.querySelector('#og')?.remove()
    const el = document.createElement('div')
    el.id = 'og'
    const whole = c.e && (c.e.kind === 'block' || c.e.kind === 'template')
    if (!img) el.className = 'wide'
    const title = esc(c.label)
    el.innerHTML = `<div class="og-text">
      <div class="og-brand">${window.__og.brand}</div>
      <span class="og-kind">${esc(label)}</span>
      <h1 style="--og-title:${c.label.length > 22 ? 54 : c.label.length > 14 ? 64 : 76}px">${title}</h1>
      <p>${esc(c.description)}</p>
      <div class="og-fws">${window.__og.marks}</div>
    </div>${img ? `<div class="og-art${whole ? ' page' : ''}"><img src="${img}" alt=""></div>` : ''}`
    if (!img) el.querySelector('h1').style.removeProperty('--og-title')
    document.body.append(el)
    await Promise.all([...el.querySelectorAll('img')].map((i) => i.decode().catch(() => {})))
    await document.fonts.ready
  }, { label: c.label, description: c.picture ?? c.description, e: c.e ? { kind: c.e.kind } : null }, img, c.e ? KIND[c.e.kind] ?? 'Component' : c.kind)
  await writeFile(join(OUT, `${c.id}.jpg`), await page.screenshot({ type: 'jpeg', quality: 74, clip: { x: 0, y: 0, width: 1200, height: 630 } }))
  manifest[c.id] = c.hash
  if (++n % 40 === 0) process.stdout.write(`${n}/${todo.length} `)
}
// Only pictures of pages that still exist are kept in the list.
const live = new Set(cards.map((c) => c.id))
for (const k of Object.keys(manifest)) if (!live.has(k)) delete manifest[k]
await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 1)}\n`)
await browser.close()
server.close()
console.log(`\n${todo.length} share picture${todo.length === 1 ? '' : 's'} written.`)
