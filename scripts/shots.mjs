// Card images for blocks and templates: each one mounted at 1280px in the built site, in light
// and dark, saved as apps/site/public/shots/<slug>-<scheme>.webp (1280x880).
// Components (UI, motion, charts, primitives) get a picture too: the demo mounted at its own
// size, cropped round what it draws, on a transparent background at 2x, so the card shows the
// whole component at a size that reads instead of squeezing a live one into the card. Their
// sizes go to sizes.json, so the card can reserve the picture.
//
//   pnpm shots            only what changed since the last run (sources hashed in manifest.json)
//   pnpm shots --all      everything
//   pnpm shots --next=30  the next 30 that changed: repeat until it says they are up to date, and a
//                         run that is cut off loses one batch, not the lot
//   pnpm shots <slug>… --rest-unchanged   only these, and mark the others as current
//   pnpm shots hero-product pricing-cards   just these
//   pnpm shots --small    only the 640px copies (shots/640), of every picture wider than 800px
//
// Each picture wider than 800px also gets a 640px copy, which is what a card on a phone or an
// ordinary screen loads.
//
// Needs a built site (`pnpm build:site`); run it again and rebuild after a block or template changes.
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { basename, extname, join, normalize } from 'node:path'
import puppeteer from 'puppeteer-core'
import { buildCatalog } from '../apps/site/catalog.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const DIST = join(ROOT, 'apps/site/dist')
const OUT = join(ROOT, 'apps/site/public/shots')
const MANIFEST = join(OUT, 'manifest.json')
// Each block's height at 1280px, so its page can reserve the stage before the live block mounts.
const HEIGHTS = join(OUT, 'heights.json')
// Component pictures' sizes in CSS px (the files are twice that).
// Each block's height at a phone's width (390px): a phone shows a block at its own width, so its
// page reserves this instead.
const PHONE = join(OUT, 'heights-phone.json')
const SIZES = join(OUT, 'sizes.json')
const PICTURED = new Set(['ui', 'animated', 'chart', 'map', 'primitive'])
// Components whose point is what opens: the picture shows them open. `alone` crops to what
// opened (a dialog in the middle of the screen); otherwise the trigger is kept in the picture.
const OPEN = {
  dialog: { how: 'click', alone: true },
  'alert-dialog': { how: 'click', alone: true },
  drawer: { how: 'click', alone: true, inView: true },
  toast: { how: 'click', alone: true },
  // The demo's own (hidden) Open button raises the sheet to its middle snap.
  sheet: { how: 'press', sel: '[data-slot="controls"] button' },
  // Shown in use: typed into, signed, playing, unfolded or pointed at.
  'password-strength': { how: 'type', sel: 'input', text: 'Maple-tea-33' },
  'password-input': { how: 'type', sel: 'input', text: 'Maple-tea-33' },
  'otp-input': { how: 'type', sel: 'input', text: '4821' },
  'prompt-input': { how: 'type', sel: 'textarea', text: 'Plan three slow days in Kyoto' },
  'autocomplete': { how: 'type', sel: 'input', text: 'bl' },
  'trigger-menu': { how: 'type', sel: 'textarea', text: 'Dinner with @' },
  'token-input': { how: 'type', sel: '[contenteditable="true"], textarea', text: 'Dinner with @' },
  combobox: { how: 'click', sel: '[data-slot="combobox-trigger"]' },
  'signature-pad': { how: 'sign', sel: 'canvas' },
  collapsible: { how: 'press', sel: '[data-slot="collapsible-trigger"]' },
  'file-tree': { how: 'press', sel: '[data-slot="file-tree-row"][data-id="src"]' },
  'deploy-pipeline': { how: 'press', sel: '[data-slot="deploy-pipeline"] button', wait: 2600 },
  confetti: { how: 'press', sel: 'button', wait: 420 },
  'hover-preview': { how: 'hover', sel: '[data-slot="hover-preview-item"]:nth-child(2)', inView: true },
  'animated-tooltip': { how: 'hover', sel: '[data-slot="animated-tooltip-item"]:nth-child(2)', inView: true },
  // In view: a picture beyond the viewport takes the pointer off, so the dock shrinks back and the tooltip fades.
  dock: { how: 'hover', sel: '[data-slot="dock-item"]:nth-child(3)', inView: true, headroom: 96 },
  'flow-canvas': { how: 'press', sel: 'button[aria-label="Zoom in"]', times: 1, hide: '[data-slot*="minimap"]' },
  toaster: { how: 'press', sel: '[data-slot="controls"] button' },
  'radial-menu': { how: 'press', sel: '[data-slot="radial-menu-trigger"]' },
  popover: { how: 'click' },
  menu: { how: 'click' },
  menubar: { how: 'click' },
  select: { how: 'click', sel: '[data-slot="select-trigger"], button' },
  'navigation-menu': { how: 'click' },
  'date-picker': { how: 'click', sel: '[data-slot$="trigger"], button' },
  'hover-card': { how: 'hover', sel: '[data-slot$="trigger"], a, button' },
  tooltip: { how: 'hover' },
  'context-menu': { how: 'context', sel: '[data-slot="context-menu-trigger"], [data-slot$="trigger"], [data-slot="context-menu"] > *' },
}
const W = 1280
const H = 880 // the shape of the window on the card (see .card-shot)
const SCHEMES = ['light', 'dark']

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('No built site: run `pnpm build:site` first.')
  process.exit(1)
}

const args = process.argv.slice(2)
const all = args.includes('--all')
// --heights: only measure every block's height, at 1280px and at a phone's 390px (no screenshots).
const heightsOnly = args.includes('--heights')
const only = args.filter((a) => !a.startsWith('--'))
const next = Number(args.find((a) => a.startsWith('--next='))?.slice(7)) || Infinity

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
const phone = existsSync(PHONE) ? JSON.parse(readFileSync(PHONE, 'utf8')) : {}
const changed = entries.filter((e) => {
  if (heightsOnly) return e.kind === 'block'
  if (only.length) return only.includes(e.slug)
  if (all) return true
  return manifest[e.slug] !== hashOf(e.slug) || SCHEMES.some((s) => !existsSync(join(OUT, `${e.slug}-${s}.webp`))) || (PICTURED.has(e.kind) && !sizes[e.slug])
})
const todo = changed.slice(0, next)
if (!todo.length && !process.argv.includes('--small')) {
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
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--hide-scrollbars', '--font-render-hinting=none'],
})
const page = await browser.newPage()
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 })
await mkdir(join(OUT, '640'), { recursive: true })
const shrinker = await browser.newPage()
await page.bringToFront()

// A card's picture is a thumbnail: one heavy with photographs is taken again at a lower quality
// until it is a reasonable weight (photos hide it; flat interface colours never get this far).
const HEAVY = 90_000
async function save(path, quality, options) {
  let shot
  for (const q of [quality, 62, 46, 34]) {
    shot = await page.screenshot({ type: 'webp', quality: q, ...options })
    if (shot.length <= HEAVY) break
  }
  await writeFile(path, shot)
  await small(path, shot)
}

/** The 640px copy of a picture wider than 800px. */
async function small(path, bytes) {
  const copy = join(OUT, '640', basename(path))
  const data = await shrinker.evaluate(async (b64) => {
    const image = await createImageBitmap(await (await fetch(`data:image/webp;base64,${b64}`)).blob())
    if (image.width <= 800) return null
    const w = 640, h = Math.round((image.height * w) / image.width)
    const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h })
    canvas.getContext('2d').drawImage(await createImageBitmap(image, { resizeWidth: w, resizeHeight: h, resizeQuality: 'high' }), 0, 0)
    return canvas.toDataURL('image/webp', 0.82).split(',')[1]
  }, Buffer.from(bytes).toString('base64'))
  if (data) await writeFile(copy, Buffer.from(data, 'base64'))
  else await rm(copy, { force: true })
}
if (process.argv.includes('--small')) {
  const files = readdirSync(OUT).filter((f) => f.endsWith('.webp'))
  for (const f of files) await small(join(OUT, f), readFileSync(join(OUT, f)))
  console.log(`640px copies: ${readdirSync(join(OUT, '640')).length} of ${files.length} pictures.`)
  await browser.close()
  process.exit(0)
}

/** A component's picture: its demo at its own size, cropped round what it draws. */
async function picture(e, scheme) {
  const open = OPEN[e.slug]
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 2 })
  await page.evaluate(async (slug) => {
    const frame = await window.__uvShot(slug)
    const shot = document.querySelector('#us-shot')
    // Transparent, so the card's own surface shows through in either theme.
    document.documentElement.style.background = document.body.style.background = shot.style.background = 'transparent'
    for (const c of document.body.children) if (c !== shot) c.style.visibility = 'hidden'
    shot.style.minHeight = '0'
    shot.style.font = '14px/1.5 var(--sans)'
    // A demo that draws its card on the frame itself (a text toolbar, a tooltip over a photo) is
    // shown at the size it has; the rest get a wide, empty frame.
    const own = getComputedStyle(frame)
    if (own.backgroundImage !== 'none' || own.borderTopWidth !== '0px') { frame.style.scale = 'none'; frame.style.margin = '48px'; frame.dataset.card = '' }
    else frame.style.cssText = 'width:1280px;scale:none;margin:0;padding:48px;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;align-items:start;box-sizing:border-box'
    for (const c of frame.querySelectorAll('[data-slot="controls"]')) c.style.display = 'none'
    await document.fonts.ready
    await new Promise((r) => setTimeout(r, 2000)) // entrance motion settles
    // Tile maps: wait for their first tiles (data-ready), then for the camera to settle.
    const tiles = frame.querySelector('.maplibregl-map')?.closest('[data-slot$="-map"]')
    for (let t = 0; tiles && !tiles.hasAttribute('data-ready') && t < 100; t++) await new Promise((r) => setTimeout(r, 200))
    if (tiles) await new Promise((r) => setTimeout(r, 1500))
  }, e.slug)
  // What opened: popups, menus and dialogs, wherever they were put in the page.
  const popups = () => page.evaluate(() => {
    const sel = '[data-slot$="-content"], [data-slot$="-popup"], [data-slot$="-viewport"], dialog[open], [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [role="tooltip"], [data-slot$="-toast"], [data-slot="toast"], [data-slot^="sheet-"][data-slot$="panel"]'
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
    for (const el of document.querySelectorAll(sel)) {
      const r = el.getBoundingClientRect()
      const cs = getComputedStyle(el)
      if (r.width < 4 || r.height < 4 || cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) continue
      if (r.width >= innerWidth - 2 && r.height >= innerHeight - 2) continue // a full-screen layer
      x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom)
    }
    return x0 === Infinity ? null : { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }
  })
  const measure = () => page.evaluate(() => {
    scrollTo(0, 0)
    const frame = document.querySelector('#us-shot .frame')
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
    if (frame.hasAttribute('data-card')) { const r = frame.getBoundingClientRect(); x0 = r.left; y0 = r.top; x1 = r.right; y1 = r.bottom }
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
  if (open?.headroom) await page.$eval('#us-shot .frame', (el, px) => { el.style.paddingTop = `${px}px` }, open.headroom)
  let box = await measure()
  // A wide or fluid component (a chart, an accordion, a table) is shown at 560px, the width it
  // has on a docs page, so its text stays readable on a card.
  if (box && box.w > 600) {
    await page.evaluate(() => {
      const frame = document.querySelector('#us-shot .frame')
      frame.style.width = '656px'
    })
    await new Promise((r) => setTimeout(r, 900))
    box = await measure()
  }
  if (open) {
    // Backdrops would tint the picture: what opened is shown on its own.
    await page.addStyleTag({ content: '::backdrop{background:transparent!important;backdrop-filter:none!important}[data-slot$="backdrop"],[data-slot$="overlay"]{visibility:hidden!important}' })
    // The first trigger that is drawn, pressed (or pointed at) with the mouse.
    const at = await page.evaluate((sel) => {
      for (const el of document.querySelectorAll(`#us-shot .frame :is(${sel})`)) {
        const r = el.getBoundingClientRect()
        if (r.width > 2 && r.height > 2) return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
      }
      return null
    }, open.sel ?? 'button, [data-slot$="trigger"]')
    if (open.hide) await page.$$eval(`#us-shot .frame ${open.hide}`, (l) => l.forEach((e) => { e.style.visibility = 'hidden' }))
    if (open.how === 'type' && at) {
      await page.mouse.click(at.x, at.y)
      await page.keyboard.type(open.text, { delay: 40 })
      await new Promise((r) => setTimeout(r, 1400))
      box = (await measure()) ?? box
    } else if (open.how === 'sign') {
      const c = await page.$eval(`#us-shot .frame ${open.sel}`, (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height } })
      // A signature: a tall loop, a run of small waves and a flourish back underneath.
      const at = (t) => (t < 0.3 ? [0.2 + 0.1 * Math.sin(t * 21), 0.42 - 0.24 * Math.sin(t * 16)] : t < 0.8 ? [0.26 + (t - 0.3) * 0.96, 0.5 - 0.09 * Math.sin((t - 0.3) * 62) * (1.25 - t)] : [0.74 - (t - 0.8) * 2.3, 0.6 + 0.05 * Math.sin((t - 0.8) * 15)])
      for (let i = 0; i <= 150; i++) {
        const [px, py] = at(i / 150)
        await page.mouse.move(c.x + px * c.w, c.y + py * c.h)
        if (!i) await page.mouse.down()
      }
      await page.mouse.up()
      await new Promise((r) => setTimeout(r, 500))
      box = (await measure()) ?? box
    } else if (open.how === 'press') {
      for (let i = 0; i < (open.times ?? 1); i++) {
        await page.evaluate((sel) => document.querySelector(`#us-shot .frame :is(${sel})`)?.click(), open.sel)
        await new Promise((r) => setTimeout(r, open.wait ?? 1400))
      }
      await page.evaluate(() => document.activeElement?.blur()) // no focus ring in the picture
      box = (await measure()) ?? box
    } else if (at) {
      await page.mouse.move(at.x - 12, at.y, { steps: 4 })
      await new Promise((r) => setTimeout(r, 120))
      await page.mouse.move(at.x, at.y, { steps: 4 })
      if (open.how === 'context') await page.mouse.click(at.x, at.y, { button: 'right' })
      else if (open.how === 'click') await page.mouse.click(at.x, at.y)
      await new Promise((r) => setTimeout(r, 1400))
      box = (await measure()) ?? box
    } else console.warn(`\n${e.slug}: no trigger to open`)
  }
  if (open && !['press', 'sign'].includes(open.how)) {
    const pop = await popups()
    if (pop) box = open.alone || !box ? pop : { x: Math.min(box.x, pop.x), y: Math.min(box.y, pop.y), w: Math.max(box.x + box.w, pop.x + pop.w) - Math.min(box.x, pop.x), h: Math.max(box.y + box.h, pop.y + pop.h) - Math.min(box.y, pop.y) }
    else if (open.how !== 'type' && open.how !== 'hover') console.warn(`\n${e.slug}: nothing opened`)
  }
  if (!box) {
    console.warn(`\n${e.slug}: nothing drawn`)
    return
  }
  // Room for shadows and focus rings.
  const pad = 20
  const clip = { x: Math.max(0, Math.floor(box.x - pad)), y: Math.max(0, Math.floor(box.y - pad)), width: Math.ceil(Math.min(W, box.w + pad * 2)), height: Math.ceil(box.h + pad * 2) }
  await save(join(OUT, `${e.slug}-${scheme}.webp`), 86, { clip, omitBackground: true, captureBeyondViewport: !open?.inView })
  sizes[e.slug] = [clip.width, clip.height]
  if (open) {
    // What opened may have been put outside the shot: start the next one on a clean page.
    await page.mouse.move(1, 1)
    await page.goto(`${base}installation/`, { waitUntil: 'networkidle0' })
    await page.evaluate((s) => { document.documentElement.dataset.theme = s }, scheme)
  }
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 })
  process.stdout.write(`${e.slug}-${scheme} `)
}

for (const scheme of heightsOnly ? ['light'] : SCHEMES) {
  await page.evaluateOnNewDocument((s) => { document.cookie = `us-theme=${s}; Path=/` }, scheme)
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
      // A hero that plays its own example is shown with it done.
      if (document.querySelector('#us-shot :is([data-slot=hero-request], [data-slot=hero-calendar], [data-slot=hero-answer], [data-slot=hero-notes], [data-slot=hero-issue])')) await new Promise((r) => setTimeout(r, 3600))
      // A game mid-play says more than an empty board.
      for (const i of [0, 1]) { const b = document.querySelectorAll('#us-shot [data-slot=hero-game-numbers] button')[i]; if (b) { b.click(); await new Promise((r) => setTimeout(r, 500)) } }
      // A page on a scene: wait for the first one to have drawn.
      const scene = document.querySelector('#us-shot [data-backdrop] canvas')
      for (let t = 0; scene && Number(scene.dataset.frames ?? 0) < 6 && t < 60; t++) await new Promise((r) => setTimeout(r, 200))
    }, e.slug)
    if (e.kind === 'block' && scheme === 'light') heights[e.slug] = await page.evaluate(() => Math.round(document.querySelector('#us-shot .frame').getBoundingClientRect().height))
    if (heightsOnly) continue
    const measure = () => page.evaluate(() => {
      scrollTo(0, 0)
      const frame = document.querySelector('#us-shot .frame')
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
        const shot = document.querySelector('#us-shot')
        const frame = shot.querySelector('.frame')
        shot.style.width = frame.style.width = '960px'
        shot.style.paddingTop = '0px'
        const ink = (p) => `color-mix(in oklab, var(--ui-foreground, currentColor) ${p}%, transparent)`
        const bar = (w, h, p = 9, r = 6) => `<i style="display:block;width:${w}px;height:${h}px;border-radius:${r}px;background:${ink(p)}"></i>`
        const hero = `<div style="display:grid;justify-items:center;gap:14px;padding:56px 0 40px">${bar(120, 22, 7, 99)}${bar(520, 34, 12)}${bar(380, 34, 12)}<div style="height:6px"></div>${bar(440, 11)}${bar(360, 11)}<div style="display:flex;gap:10px;margin-top:14px">${bar(116, 36, 16, 8)}${bar(100, 36, 8, 8)}</div></div>`
        const cards = `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:24px 48px">${[0, 1, 2].map(() => `<div style="display:grid;gap:10px;align-content:start;height:150px;padding:20px;border-radius:14px;border:1px solid ${ink(10)}">${bar(36, 36, 9, 10)}${bar(140, 13, 12)}${bar(200, 10)}${bar(170, 10)}</div>`).join('')}</div>`
        const nav = `<div style="display:flex;align-items:center;gap:22px;padding:18px 48px">${bar(110, 18, 12)}<span style="flex:1"></span>${bar(56, 10)}${bar(56, 10)}${bar(56, 10)}<span style="flex:1"></span>${bar(96, 34, 14, 8)}</div>`
        const wrap = (html) => { const d = document.createElement('div'); d.className = 'us-shot-mock'; d.innerHTML = html; return d }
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
        await page.evaluate(() => { const shot = document.querySelector('#us-shot'); shot.style.width = shot.querySelector('.frame').style.width = '1280px' })
        await new Promise((r) => setTimeout(r, 300))
        box = await measure()
      }
      mockW = await page.evaluate(() => document.querySelector('#us-shot').offsetWidth)
    }
    // A short block is moved down to the middle of the 1280x720 view, so its window stays on screen.
    if (!mock && e.kind === 'block' && box.h < H - 112 && box.y + box.h / 2 < H / 2) {
      await page.evaluate((d) => { document.querySelector('#us-shot').style.paddingTop = `${d}px` }, Math.round(H / 2 - (box.y + box.h / 2)))
      await new Promise((r) => setTimeout(r, 300))
      box = await measure()
    }
    if (process.env.SHOTS_DEBUG) console.log(e.slug, box)
    let clip
    if (e.kind === 'template') clip = { x: 0, y: 0, width: W, height: H, scale: 1 }
    else if (mock) {
      // The whole 960px page width; the window at the top, the bottom, or round the block.
      const w = mockW, h = w * (H / W)
      const total = await page.evaluate(() => document.querySelector('#us-shot').scrollHeight)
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
    // Taking a clip resizes the page for the picture, which clears a WebGL canvas: a template is just the view.
    await save(join(OUT, `${e.slug}-${scheme}.webp`), 82, e.kind === 'template' ? { captureBeyondViewport: false } : { clip })
    process.stdout.write(`${e.slug}-${scheme} `)
  }
}
// Each block again on its own page at a phone's size, where the site shows it at the phone's width.
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true })
for (const e of todo.filter((x) => x.kind === 'block')) {
  await page.goto(`${base}c/${e.slug}/`, { waitUntil: 'networkidle0' })
  await page.waitForSelector('.stage-preview[data-stage] > .frame', { timeout: 15000 }).catch(() => {})
  await new Promise((r) => setTimeout(r, 900))
  const h = await page.evaluate(() => Math.round(document.querySelector('.stage-preview[data-stage]')?.getBoundingClientRect().height ?? 0))
  if (h) phone[e.slug] = h
}
await writeFile(HEIGHTS, `${JSON.stringify(Object.fromEntries(Object.entries(heights).sort()), null, 2)}\n`)
await writeFile(PHONE, `${JSON.stringify(Object.fromEntries(Object.entries(phone).sort()), null, 2)}\n`)
await writeFile(SIZES, `${JSON.stringify(Object.fromEntries(Object.entries(sizes).sort()))}\n`)
// --rest-unchanged (with slugs): a shared file changed (demos.css, the theme) but only the named
// cards look different, so mark every other card as current instead of shooting it again later.
if (!heightsOnly) for (const e of only.length && args.includes('--rest-unchanged') ? entries : todo) manifest[e.slug] = hashOf(e.slug)
await writeFile(`${MANIFEST}.tmp`, `${JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 2)}\n`)
await rename(`${MANIFEST}.tmp`, MANIFEST)
await browser.close()
server.close()
console.log(heightsOnly ? `\n${todo.length} block heights measured.` : `\n${todo.length} card image pairs written${changed.length > todo.length ? `, ${changed.length - todo.length} to go` : ''}.`)
