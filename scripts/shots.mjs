// Card images for blocks and templates: each one mounted at 1280px in the built site, in light
// and dark, saved as apps/site/public/shots/<slug>-<scheme>.webp (1280x880).
// Components (UI, motion, charts, primitives) get a picture too: the demo mounted at its own
// size, cropped round what it draws, on a transparent background at 2x, so the card shows the
// whole component at a size that reads instead of squeezing a live one into the card. Their
// sizes go to sizes.json, so the card can reserve the picture.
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
// Each block's height at 1280px, so its page can reserve the stage before the live block mounts.
const HEIGHTS = join(OUT, 'heights.json')
// Component pictures' sizes in CSS px (the files are twice that).
const SIZES = join(OUT, 'sizes.json')
const PICTURED = new Set(['ui', 'animated', 'chart', 'primitive'])
const W = 1280
const H = 880 // the shape of the window on the card (see .card-shot)
const SCHEMES = ['light', 'dark']

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('No built site: run `pnpm build:site` first.')
  process.exit(1)
}

const args = process.argv.slice(2)
const all = args.includes('--all')
// --heights: only measure every block's height (no screenshots), e.g. after adding this file.
const heightsOnly = args.includes('--heights')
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
    join(ROOT, 'packages/core/src/components', `${slug}.ts`),
    join(ROOT, 'apps/playground/src/animated/react', `${slug}.tsx`),
    join(ROOT, 'apps/playground/src/components/react', `${slug}.tsx`),
    join(ROOT, 'apps/playground/src/components/demos.css'),
    join(ROOT, 'registry/template-content', `${slug}.ts`),
    join(ROOT, 'registry/templates.mjs'),
    ...themeFiles,
  ]) if (existsSync(f)) h.update(f).update(readFileSync(f))
  return h.digest('hex').slice(0, 16)
}

const catalog = await buildCatalog()
const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {}
const entries = catalog.filter((e) => e.kind === 'block' || e.kind === 'template' || PICTURED.has(e.kind))
const sizes = existsSync(SIZES) ? JSON.parse(readFileSync(SIZES, 'utf8')) : {}
const heights = existsSync(HEIGHTS) ? JSON.parse(readFileSync(HEIGHTS, 'utf8')) : {}
const todo = entries.filter((e) => {
  if (heightsOnly) return e.kind === 'block'
  if (only.length) return only.includes(e.slug)
  if (all) return true
  return manifest[e.slug] !== hashOf(e.slug) || SCHEMES.some((s) => !existsSync(join(OUT, `${e.slug}-${s}.webp`))) || (PICTURED.has(e.kind) && !sizes[e.slug])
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

/** A component's picture: its demo at its own size, cropped round what it draws. */
async function picture(e, scheme) {
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 2 })
  await page.evaluate(async (slug) => {
    const frame = await window.__uvShot(slug)
    const shot = document.querySelector('#uv-shot')
    // Transparent, so the card's own surface shows through in either theme.
    document.documentElement.style.background = document.body.style.background = shot.style.background = 'transparent'
    for (const c of document.body.children) if (c !== shot) c.style.visibility = 'hidden'
    shot.style.minHeight = '0'
    frame.style.cssText = 'width:1280px;scale:none;margin:0;padding:48px;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;align-items:start;box-sizing:border-box'
    for (const c of frame.querySelectorAll('[data-slot="controls"]')) c.style.display = 'none'
    await document.fonts.ready
    await new Promise((r) => setTimeout(r, 2000)) // entrance motion settles
  }, e.slug)
  const measure = () => page.evaluate(() => {
    scrollTo(0, 0)
    const frame = document.querySelector('#uv-shot .frame')
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
    for (const el of frame.querySelectorAll('*')) {
      const r = el.getBoundingClientRect()
      const cs = getComputedStyle(el)
      if (r.width < 1 || r.height < 1 || cs.visibility === 'hidden' || cs.position === 'fixed' || +cs.opacity === 0) continue
      // Only what is drawn: each box cut to the overflow boxes around it.
      let l = r.left, t = r.top, rr = r.right, b = r.bottom
      for (let a = el.parentElement; a && a !== frame; a = a.parentElement) {
        const acs = getComputedStyle(a)
        if (!/(hidden|clip|auto|scroll)/.test(acs.overflowX + acs.overflowY)) continue
        const ar = a.getBoundingClientRect()
        l = Math.max(l, ar.left); t = Math.max(t, ar.top); rr = Math.min(rr, ar.right); b = Math.min(b, ar.bottom)
      }
      if (rr - l < 1 || b - t < 1) continue
      x0 = Math.min(x0, l); y0 = Math.min(y0, t); x1 = Math.max(x1, rr); y1 = Math.max(y1, b)
    }
    return x0 === Infinity ? null : { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }
  })
  let box = await measure()
  // A wide or fluid component (a chart, an accordion, a table) is shown at 560px, the width it
  // has on a docs page, so its text stays readable on a card.
  if (box && box.w > 600) {
    await page.evaluate(() => {
      const frame = document.querySelector('#uv-shot .frame')
      frame.style.width = '656px'
    })
    await new Promise((r) => setTimeout(r, 900))
    box = await measure()
  }
  if (!box) {
    console.warn(`\n${e.slug}: nothing drawn`)
    return
  }
  // Room for shadows and focus rings.
  const pad = 20
  const clip = { x: Math.max(0, Math.floor(box.x - pad)), y: Math.max(0, Math.floor(box.y - pad)), width: Math.ceil(Math.min(W, box.w + pad * 2)), height: Math.ceil(box.h + pad * 2) }
  await page.screenshot({ path: join(OUT, `${e.slug}-${scheme}.webp`), type: 'webp', quality: 86, clip, omitBackground: true, captureBeyondViewport: true })
  sizes[e.slug] = [clip.width, clip.height]
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 })
  process.stdout.write(`${e.slug}-${scheme} `)
}

for (const scheme of heightsOnly ? ['light'] : SCHEMES) {
  await page.evaluateOnNewDocument((s) => { document.cookie = `uv-theme=${s}; Path=/` }, scheme)
  await page.goto(`${base}installation/`, { waitUntil: 'networkidle0' })
  await page.evaluate((s) => { document.documentElement.dataset.theme = s }, scheme)
  for (const e of todo) {
    if (PICTURED.has(e.kind)) {
      if (heightsOnly) continue
      await picture(e, scheme)
      continue
    }
    // The content's box: visible descendants a few levels down (a block's wrapper is often wider
    // than what it draws).
    await page.evaluate(async (slug) => {
      await window.__uvShot(slug)
      await document.fonts.ready
      await new Promise((r) => setTimeout(r, 1800)) // entrance motion settles
    }, e.slug)
    if (e.kind === 'block' && scheme === 'light') heights[e.slug] = await page.evaluate(() => Math.round(document.querySelector('#uv-shot .frame').getBoundingClientRect().height))
    if (heightsOnly) continue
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
    // A wide, thin block (a navbar, a banner, a logo strip, a footer) would be a sliver across the
    // card. It is shown whole instead, at 960px, in a faint mock page: at the top, the bottom or
    // between sections, where it would sit on a site.
    let mock = null
    let mockW = 960
    if (e.kind === 'block' && box.w > 640 && box.h < 260) {
      const at = /navbar|banner/.test(e.slug) ? 'top' : /footer/.test(e.slug) ? 'bottom' : 'middle'
      mock = await page.evaluate((at, banner) => {
        const shot = document.querySelector('#uv-shot')
        const frame = shot.querySelector('.frame')
        shot.style.width = frame.style.width = '960px'
        shot.style.paddingTop = '0px'
        const ink = (p) => `color-mix(in oklab, var(--ui-foreground, currentColor) ${p}%, transparent)`
        const bar = (w, h, p = 9, r = 6) => `<i style="display:block;width:${w}px;height:${h}px;border-radius:${r}px;background:${ink(p)}"></i>`
        const hero = `<div style="display:grid;justify-items:center;gap:14px;padding:56px 0 40px">${bar(120, 22, 7, 99)}${bar(520, 34, 12)}${bar(380, 34, 12)}<div style="height:6px"></div>${bar(440, 11)}${bar(360, 11)}<div style="display:flex;gap:10px;margin-top:14px">${bar(116, 36, 16, 8)}${bar(100, 36, 8, 8)}</div></div>`
        const cards = `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:24px 48px">${[0, 1, 2].map(() => `<div style="display:grid;gap:10px;align-content:start;height:150px;padding:20px;border-radius:14px;border:1px solid ${ink(10)}">${bar(36, 36, 9, 10)}${bar(140, 13, 12)}${bar(200, 10)}${bar(170, 10)}</div>`).join('')}</div>`
        const nav = `<div style="display:flex;align-items:center;gap:22px;padding:18px 48px">${bar(110, 18, 12)}<span style="flex:1"></span>${bar(56, 10)}${bar(56, 10)}${bar(56, 10)}<span style="flex:1"></span>${bar(96, 34, 14, 8)}</div>`
        const wrap = (html) => { const d = document.createElement('div'); d.className = 'uv-shot-mock'; d.innerHTML = html; return d }
        // A banner sits above a navbar; a navbar above the page.
        const before = { top: '', middle: hero, bottom: hero + cards }[at]
        const after = { top: (banner ? nav : '') + hero + cards, middle: cards, bottom: '' }[at]
        if (before) frame.before(wrap(before))
        if (after) frame.after(wrap(after))
        return at
      }, at, /banner/.test(e.slug))
      await new Promise((r) => setTimeout(r, 400))
      box = await measure()
      // Too wide for 960 (a fixed-width layout): back to the full width.
      if (box.x + box.w > 962) {
        await page.evaluate(() => { const shot = document.querySelector('#uv-shot'); shot.style.width = shot.querySelector('.frame').style.width = '1280px' })
        await new Promise((r) => setTimeout(r, 300))
        box = await measure()
      }
      mockW = await page.evaluate(() => document.querySelector('#uv-shot').offsetWidth)
    }
    // A short block is moved down to the middle of the 1280x720 view, so its window stays on screen.
    if (!mock && e.kind === 'block' && box.h < H - 112 && box.y + box.h / 2 < H / 2) {
      await page.evaluate((d) => { document.querySelector('#uv-shot').style.paddingTop = `${d}px` }, Math.round(H / 2 - (box.y + box.h / 2)))
      await new Promise((r) => setTimeout(r, 300))
      box = await measure()
    }
    if (process.env.SHOTS_DEBUG) console.log(e.slug, box)
    let clip
    if (e.kind === 'template') clip = { x: 0, y: 0, width: W, height: H, scale: 1 }
    else if (mock) {
      // The whole 960px page width; the window at the top, the bottom, or round the block.
      const w = mockW, h = w * (H / W)
      const total = await page.evaluate(() => document.querySelector('#uv-shot').scrollHeight)
      const y = mock === 'top' ? 0 : mock === 'bottom' ? Math.max(0, Math.min(H - h, total - h)) : Math.max(0, Math.min(H - h, box.y + box.h / 2 - h / 2))
      clip = { x: 0, y, width: w, height: h, scale: W / w }
    }
    else {
      // A window around the content with room to breathe, zoomed up to 2x. A wide, thin
      // block (a navbar, a banner, a logo strip) would be a sliver across a whole-width window:
      // its window is cropped round its middle instead, so it fills at least a third of the height.
      // A tall block shows its top.
      const pad = 56
      const fit = Math.max(box.w + pad * 2, (box.h + pad * 2) * (W / H))
      const thin = (box.h / 0.34) * (W / H)
      const w = Math.min(W, Math.max(640, Math.min(fit, Math.max(thin, (box.h + pad * 2) * (W / H)))))
      const h = w * (H / W)
      const cx = box.x + box.w / 2
      const x = Math.min(Math.max(0, cx - w / 2), W - w)
      const y = Math.min(H - h, box.h + pad * 2 > h ? Math.max(0, box.y - pad) : Math.max(0, box.y + box.h / 2 - h / 2))
      clip = { x, y, width: w, height: h, scale: W / w }
    }
    await page.screenshot({ path: join(OUT, `${e.slug}-${scheme}.webp`), type: 'webp', quality: 82, clip })
    process.stdout.write(`${e.slug}-${scheme} `)
  }
}
await writeFile(HEIGHTS, `${JSON.stringify(Object.fromEntries(Object.entries(heights).sort()), null, 2)}\n`)
await writeFile(SIZES, `${JSON.stringify(Object.fromEntries(Object.entries(sizes).sort()))}\n`)
if (!heightsOnly) for (const e of todo) manifest[e.slug] = hashOf(e.slug)
await writeFile(`${MANIFEST}.tmp`, `${JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 2)}\n`)
await rename(`${MANIFEST}.tmp`, MANIFEST)
await browser.close()
server.close()
console.log(heightsOnly ? `\n${todo.length} block heights measured.` : `\n${todo.length} card image pairs written.`)
