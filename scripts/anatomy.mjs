// Anatomy drawings: for every UI, motion, chart and primitive page, an SVG wireframe of the
// component (its parts' boxes, text as bars) with a label and leader line to each part, in columns
// beside the drawing so no label ever covers it. Measured once from the React demo on the built
// site, written to apps/site/public/anatomy/<slug>.svg, plus index.json (each drawing's size,
// for the page to reserve). Colours are classes the site styles, so the drawings follow the theme
// and the framework's accent.
//
//   pnpm build:site && pnpm anatomy            changed components only
//   pnpm anatomy --all | pnpm anatomy <slug>…
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import puppeteer from 'puppeteer-core'
import { buildCatalog } from '../apps/site/catalog.mjs'
import { buildDocs } from '../apps/site/docs.mjs'
import * as K from '../tools/anatomy/kit/iso-kit.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const DIST = join(ROOT, 'apps/site/dist')
const OUT = join(ROOT, 'apps/site/public/anatomy')
const INDEX = join(OUT, 'index.json')
const KINDS = new Set(['ui', 'animated', 'chart', 'map', 'primitive'])

// The drawing's measures, in SVG units (the figure shows it at about this size on desktop).
const MAX_W = 540 // the wireframe at most this wide…
const MAX_H = 320 // …and this tall…
const MAX_K = 2 // …and a small component drawn at most this much larger
const PAD = 28
const CHAR = 7.5 // label advance per character (12.5px mono)
const GAP = 30 // least distance between two labels
const RUN = 40 // the line's run from a label to the wireframe

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('No built site: run `pnpm build:site` first.')
  process.exit(1)
}

const args = process.argv.slice(2)
const all = args.includes('--all')
const only = args.filter((a) => !a.startsWith('--'))

const files = (dir) => (existsSync(dir) ? readdirSync(dir, { recursive: true }).map((f) => join(dir, f)).filter((f) => statSync(f).isFile()) : [])
const themeFiles = files(join(ROOT, 'packages/theme/src')).sort()
const hashOf = (slug) => {
  const h = createHash('sha1').update(readFileSync(new URL(import.meta.url)))
  for (const f of [...files(join(ROOT, 'registry', slug)).sort(), join(ROOT, 'packages/core/src/components', `${slug}.ts`), ...themeFiles]) if (existsSync(f)) h.update(f).update(readFileSync(f))
  return h.digest('hex').slice(0, 16)
}

const catalog = await buildCatalog()
const docs = await buildDocs(catalog)
const index = existsSync(INDEX) ? JSON.parse(readFileSync(INDEX, 'utf8')) : {}
const entries = catalog.filter((e) => KINDS.has(e.kind) && !e.pro && docs[e.slug]?.anatomy?.tree?.length)
const todo = entries.filter((e) => (only.length ? only.includes(e.slug) : all || index[e.slug]?.hash !== hashOf(e.slug)))
if (!todo.length) {
  console.log(`Anatomy drawings up to date (${entries.length}).`)
  process.exit(0)
}

// ---------------------------------------------------------------- measuring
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
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox', '--hide-scrollbars', '--font-render-hinting=none'] })
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 })
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
await page.evaluateOnNewDocument(() => { document.cookie = 'us-theme=light; Path=/' })
await page.goto(`${base}installation/`, { waitUntil: 'networkidle0' })

/** Everything the drawing needs, measured in the page. */
/** Mounts the demo; says where its trigger, input and first button are, for a real pointer. */
const mount = (slug, sel) => page.evaluate(async (slug, sel) => {
  await window.__uvShot(slug)
  const frame = document.querySelector('#us-shot .frame')
  // A frame about as wide as the docs' demo stage, so a fluid component isn't stretched thin.
  frame.style.width = '480px'
  frame.style.maxWidth = 'none'
  await document.fonts.ready
  await new Promise((r) => setTimeout(r, 900))
  const seen = (el) => { const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1 }
  const pick = sel ? [...frame.querySelectorAll(sel)].filter(seen) : []
  // A chart's plot: its biggest drawing.
  const el = sel === 'svg' ? pick.sort((a, b) => b.getBoundingClientRect().width - a.getBoundingClientRect().width)[0] : pick[0]
  if (!el) return null
  const r = el.getBoundingClientRect()
  return [r.left + r.width * (sel === 'svg' ? 0.55 : 0.5), r.top + r.height / 2]
}, slug, sel)

const measure = (slug, slots, top, opened) => page.evaluate(async (slug, slots, top, opened) => {
  const frame = document.querySelector('#us-shot .frame')
  for (const c of frame.querySelectorAll('[data-slot="controls"]')) c.style.display = 'none'
  await new Promise((r) => setTimeout(r, 150))
  // What an element's children can show: the overlap of every scrolling or clipping box
  // around them, so the off-screen slides of a carousel or rows of a scroll area aren't drawn.
  const wins = new WeakMap()
  const inner = (p) => {
    if (!p || p === frame || p === document.body || p === document.documentElement) return null
    if (wins.has(p)) return wins.get(p)
    let w = inner(p.parentElement)
    const cs = getComputedStyle(p)
    const cx = cs.overflowX !== 'visible', cy = cs.overflowY !== 'visible'
    if (cx || cy) {
      const r = p.getBoundingClientRect()
      w = { left: Math.max(w?.left ?? -1e9, cx ? r.left : -1e9), right: Math.min(w?.right ?? 1e9, cx ? r.right : 1e9), top: Math.max(w?.top ?? -1e9, cy ? r.top : -1e9), bottom: Math.min(w?.bottom ?? 1e9, cy ? r.bottom : 1e9) }
    }
    wins.set(p, w)
    return w
  }
  const cut = (r, parent) => {
    const w = inner(parent)
    const left = w ? Math.max(r.left, w.left) : r.left, top = w ? Math.max(r.top, w.top) : r.top
    const right = w ? Math.min(r.right, w.right) : r.right, bottom = w ? Math.min(r.bottom, w.bottom) : r.bottom
    return { left, top, right, bottom, width: Math.max(0, right - left), height: Math.max(0, bottom - top) }
  }
  const rect = (el) => cut(el.getBoundingClientRect(), el.parentElement)
  const visible = (el) => {
    const r = rect(el)
    const cs = getComputedStyle(el)
    return r.width >= 0.5 && r.height >= 0.5 && Math.max(r.width, r.height) >= 2 && cs.visibility !== 'hidden' && cs.display !== 'none' && Number(cs.opacity) > 0.05
  }
  // A part is found by its data-slot, or its data-part when it is a UI SDK primitive's.
  const partSel = (s) => `:is([data-slot="${s}"], [data-part="${s}"])`
  const found = (scope) => slots.filter((s) => [...scope.querySelectorAll(partSel(s))].some(visible))
  let scope = frame
  // An overlay shows little while closed: open it, and measure the page (its content may sit in
  // a layer outside the frame).
  // A part that pops up (a select's list, a menu) is drawn open, as is an overlay.
  const popup = slots.some((s) => /-(content|popup|popover|positioner|listbox|menu|dropdown|options)$/.test(s) && ![...frame.querySelectorAll(partSel(s))].some(visible))
  if (opened) scope = document
  else if ((found(frame).length < 2 && slots.length > 1) || popup) {
    const trigger = [...frame.querySelectorAll('[data-slot$="trigger"], button')].find(visible)
    if (trigger) {
      trigger.click()
      await new Promise((r) => setTimeout(r, 900))
      scope = document
    }
  }
  // A layer over the whole page (an overlay's backdrop) is not part of the drawing.
  const huge = (el) => { const r = rect(el); return r.width * r.height > innerWidth * innerHeight * 0.6 }
  // (The page under the demo has buttons and inputs of its own: never those.)
  const ours = (e) => scope !== document || !e.closest('.app, .mobile-bar, .skip-link')
  const els = (s) => [...scope.querySelectorAll(partSel(s))].filter((e) => ours(e) && visible(e) && !huge(e))
  const alpha = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return c === 'transparent' ? 0 : 1; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? Number(p[3]) : 1 }
  const painted = (el) => {
    if (/^(svg|img|canvas|video|picture|input|textarea|select|button|hr)$/i.test(el.tagName)) return true
    const cs = getComputedStyle(el)
    return alpha(cs.backgroundColor) > 0.04 || cs.backgroundImage !== 'none' || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderBottomWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0 || cs.boxShadow !== 'none'
  }
  // What a part shows: its own box if it paints one; otherwise the text, boxes and pictures
  // inside it (a label's text, not the whole row it spans), so a line points at something seen.
  const shown = (el) => {
    const r = rect(el)
    if (painted(el)) return r
    const rs = []
    const walk = (node) => {
      for (const c of node.childNodes) {
        if (c.nodeType === 3) {
          if (!c.textContent.trim()) continue
          const range = document.createRange(); range.selectNodeContents(c)
          for (const q of range.getClientRects()) { const t = cut(q, c.parentElement); if (t.width > 1 && t.height > 1) rs.push(t) }
        } else if (c.nodeType === 1 && visible(c)) {
          if (painted(c)) rs.push(rect(c))
          else walk(c)
        }
      }
    }
    walk(el)
    if (!rs.length) return r
    return { left: Math.min(...rs.map((q) => q.left)), top: Math.min(...rs.map((q) => q.top)), right: Math.max(...rs.map((q) => q.right)), bottom: Math.max(...rs.map((q) => q.bottom)) }
  }
  // The component's region: what its parts show, together (an opened overlay: all its parts).
  const tops = scope === document ? slots.flatMap(els) : top.flatMap(els)
  const roots = tops.length ? tops : slots.flatMap(els).slice(0, 1)
  if (!roots.length) return { opened: scope === document, parts: [] }
  const firsts = slots.map((s) => els(s)[0]).filter(Boolean).filter((e) => scope === document || roots.some((r) => r === e || r.contains(e)))
  const region = () => {
    const rs = [...roots, ...firsts].map(shown)
    return { x: Math.min(...rs.map((r) => r.left)), y: Math.min(...rs.map((r) => r.top)), r: Math.max(...rs.map((r) => r.right)), b: Math.max(...rs.map((r) => r.bottom)) }
  }
  let R = region()
  // A long, low component (a field, a slider) stretched across the frame draws as a sliver:
  // measure it in a narrower frame, if it narrows.
  if ((R.r - R.x) / (R.b - R.y) > 3.2 && R.r - R.x > 260) {
    frame.style.width = `${Math.max(260, (R.b - R.y) * 3.2)}px`
    frame.style.maxWidth = 'none'
    await new Promise((r) => setTimeout(r, 300))
    R = region()
  }
  const clip = (r) => {
    const x = Math.max(r.left, R.x), y = Math.max(r.top, R.y), x1 = Math.min(r.right, R.r), y1 = Math.min(r.bottom, R.b)
    return x1 - x >= 0.5 && y1 - y >= 0.5 && Math.max(x1 - x, y1 - y) >= 1.5 ? { x: x - R.x, y: y - R.y, w: x1 - x, h: y1 - y } : null
  }
  const shapes = []
  const seen = new Set()
  const add = (el, slot) => {
    if (seen.has(el) || shapes.length > 260) return
    seen.add(el)
    const box = clip(rect(el))
    if (!box) return
    const cs = getComputedStyle(el)
    const filled = alpha(cs.backgroundColor) > 0.04 || cs.backgroundImage !== 'none' || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderBottomWidth) > 0 || cs.boxShadow !== 'none'
    const media = /^(svg|img|canvas|video|picture)$/i.test(el.tagName)
    shapes.push({ slot, ...box, rad: Math.min(parseFloat(cs.borderTopLeftRadius) || 0, box.w / 2, box.h / 2), filled, media, pic: /^(img|video|canvas|picture)$/i.test(el.tagName) })
  }
  for (const s of slots) for (const el of els(s)) add(el, s)
  // Inner boxes and media without a slot still shape the drawing (an icon, a card's surface).
  for (const root of roots) for (const el of root.querySelectorAll('*')) {
    if (slots.includes(el.dataset.part) || slots.includes(el.dataset.slot) || !visible(el)) continue
    const media = /^(svg|img|canvas|video)$/i.test(el.tagName)
    if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue
    const cs = getComputedStyle(el)
    if (media || alpha(cs.backgroundColor) > 0.04 || parseFloat(cs.borderTopWidth) > 0) add(el, null)
  }
  // Drawings (a chart's lines and areas): their shapes, as vectors, in the drawing's place.
  const GEOM = ['d', 'points', 'x', 'y', 'width', 'height', 'cx', 'cy', 'r', 'rx', 'ry', 'x1', 'y1', 'x2', 'y2']
  const vectors = []
  for (const root of roots) for (const svg of root.querySelectorAll('svg')) {
    const r = svg.getBoundingClientRect()
    // Its window: what the boxes around it let through.
    const box = clip(cut(r, svg.parentElement))
    if (!box || r.width < 48 || r.height < 32 || !visible(svg)) continue
    const vb = svg.viewBox?.baseVal
    const view = vb && vb.width ? `${vb.x} ${vb.y} ${vb.width} ${vb.height}` : `0 0 ${r.width} ${r.height}`
    const inv = svg.getScreenCTM()?.inverse()
    const items = [], inside = new Set()
    for (const g of svg.querySelectorAll('path, line, polyline, polygon, rect, circle, ellipse')) {
      if (!visible(g) && g.tagName !== 'path') continue
      if (g.closest('defs, clipPath, mask, pattern, marker')) continue
      const cs = getComputedStyle(g)
      const fill = cs.fill !== 'none' && alpha(cs.fill) > 0.04 && !/url\(/.test(cs.fill) ? 1 : /url\(/.test(cs.fill) ? 0.5 : 0
      const stroke = cs.stroke !== 'none' && parseFloat(cs.strokeWidth) > 0 ? 1 : 0
      if (!fill && !stroke) continue
      let attrs = GEOM.filter((a) => g.hasAttribute(a)).map((a) => `${a}="${g.getAttribute(a).replace(/"/g, '')}"`).join(' ')
      // Where it is drawn in the svg's own coordinates, whatever groups move it.
      const m = inv && g.getScreenCTM ? inv.multiply(g.getScreenCTM()) : null
      if (m && (Math.abs(m.a - 1) > 1e-3 || Math.abs(m.d - 1) > 1e-3 || Math.abs(m.b) > 1e-3 || Math.abs(m.c) > 1e-3 || Math.abs(m.e) > 0.05 || Math.abs(m.f) > 0.05)) {
        attrs += ` transform="matrix(${+m.a.toFixed(4)} ${+m.b.toFixed(4)} ${+m.c.toFixed(4)} ${+m.d.toFixed(4)} ${+m.e.toFixed(2)} ${+m.f.toFixed(2)})"`
      }
      // A shape that is (or is in) a part carries its name, to light with it.
      const own = []
      for (let o = g.closest('[data-slot], [data-part]'); o && o !== svg && svg.contains(o); o = o.parentElement?.closest('[data-slot], [data-part]')) { const n = slots.includes(o.dataset.part) ? o.dataset.part : o.dataset.slot; if (slots.includes(n)) own.push(n) }
      for (const o of own) inside.add(o)
      const part = own.length ? ` data-part="${own[0]}" data-in="${own.join(' ')}"` : ''
      items.push(`<${g.tagName.toLowerCase()}${part} class="a-vec${fill === 1 ? ' a-vec-fill' : fill ? ' a-vec-soft' : ''}${stroke ? ' a-vec-line' : ''}" ${attrs}/>`)
    }
    const markup = items.join('')
    if (!items.length || markup.length > 40000) continue
    // The whole drawing's place (the window may show only some of it), and whether it spills.
    const full = { fx: r.left - R.x - box.x, fy: r.top - R.y - box.y, fw: r.width, fh: r.height }
    let spills = Math.abs(full.fw - box.w) > 1 || Math.abs(full.fh - box.h) > 1
    try { const bb = svg.getBBox(), w = vb && vb.width ? vb : { x: 0, y: 0, width: r.width, height: r.height }; if (bb.x < w.x - w.width * 0.08 || bb.y < w.y - w.height * 0.08 || bb.x + bb.width > w.x + w.width * 1.08 || bb.y + bb.height > w.y + w.height * 1.08) spills = true } catch {}
    vectors.push({ ...box, ...full, spills, view, markup, slots: [...inside], aspect: svg.getAttribute('preserveAspectRatio') ?? 'xMidYMid meet' })
  }
  // Text, as bars: one per line box of each text node.
  const texts = []
  for (const root of roots) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    for (let n = walker.nextNode(); n && texts.length < 320; n = walker.nextNode()) {
      if (!n.textContent.trim() || !n.parentElement || !visible(n.parentElement) || n.parentElement.closest('svg')) continue
      const range = document.createRange()
      range.selectNodeContents(n)
      for (const r of range.getClientRects()) { const b = clip(cut(r, n.parentElement)); if (b && b.w > 2) texts.push(b) }
    }
  }
  // Each part to label: its first visible instance.
  const parts = []
  for (const s of slots) {
    const el = els(s)[0]
    const box = el && clip(rect(el))
    const seen = el && clip(shown(el))
    const vec = !!el && el.tagName.toLowerCase() !== 'svg' && !!el.closest('svg')
    // Every instance, so a line can reach the one nearest its label (the last of a row of items).
    const all = els(s).slice(0, 24).map((e) => clip(shown(e))).filter(Boolean)
    if (box && seen) parts.push({ slot: s, ...seen, layout: box, all, vec })
  }
  // Close what was opened.
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  return { w: R.r - R.x, h: R.b - R.y, shapes, texts, parts, vectors, opened: scope === document }
}, slug, slots, top, opened)

// ---------------------------------------------------------------- drawing
// (Versioned with the drawing code: a change here redraws them all.)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const n = (v, d = 1) => Math.round(v * 10 ** d) / 10 ** d
// Short names: the component's own name goes (`slider-thumb` → `thumb`); its top part is `root`.
const short = (slot, root, slug) => (slot === root ? 'root' : slot.startsWith(`${slug}-`) ? slot.slice(slug.length + 1) : slot.startsWith(`${root}-`) ? slot.slice(root.length + 1) : slot).replace(/-/g, ' ')

// The component lies flat and is drawn in isometric line (geometry from the Anatomy kit): every
// box that paints is a slab sitting on the box it lies in, text and drawings lie on the top
// face under them. Each slab carries the part it belongs to (`data-part`, the smallest labelled
// part around it, for hovering the drawing) and every part it is in (`data-in`): hovering a part
// or its label lifts it, and what's on it, off the rest.
const AZ = 56, EL = 42, T = 7 // camera; one layer's thickness, in px of the component
const MAX_IH = 360

/** Empty bands (an overlay drawn far from its trigger) close up to a small gap. */
function compact(m) {
  const GAP = 26
  const boxes = [...m.shapes, ...m.texts, ...m.vectors, ...m.parts, ...m.parts.map((p) => p.layout).filter(Boolean), ...m.parts.flatMap((p) => p.all ?? [])]
  const squeeze = (at, size, total) => {
    const spans = boxes.map((b) => [b[at], b[at] + b[size]]).sort((a, b) => a[0] - b[0])
    const cuts = [] // [from, by]: beyond `from`, everything moves back by `by`
    let end = 0
    for (const [a, b] of spans) { if (a - end > GAP) cuts.push([a, a - end - GAP]); end = Math.max(end, b) }
    if (!cuts.length) return total
    const f = (v) => v - cuts.filter(([from]) => v >= from - 0.01).reduce((t, [, by]) => t + by, 0)
    for (const b of new Set(boxes)) b[at] = f(b[at])
    return f(total)
  }
  m.w = squeeze('x', 'w', m.w)
  m.h = squeeze('y', 'h', m.h)
}

function draw(slug, m, labelSlots, rootSlot) {
  compact(m)
  const has = (o, s, e = 0.75) => o.x <= s.x + e && o.y <= s.y + e && o.x + o.w >= s.x + s.w - e && o.y + o.h >= s.y + s.h - e
  // Slabs: bigger first; a box lies on the boxes around it (equal boxes: the earlier is under).
  const same = (a, b) => Math.abs(a.x - b.x) < 1.5 && Math.abs(a.y - b.y) < 1.5 && Math.abs(a.w - b.w) < 1.5 && Math.abs(a.h - b.h) < 1.5
  const painted = m.shapes.filter((q) => q.filled || q.media)
    .filter((q) => !(q.media && m.vectors.some((v) => Math.abs(v.x - q.x) < 1 && Math.abs(v.y - q.y) < 1 && Math.abs(v.w - q.w) < 1)))
  // Every labelled part is a slab too, painted or not: the anatomy is its parts.
  // (Not a part drawn inside a chart's vectors: the drawing shows it, and lights it.)
  const partBoxes = labelSlots.map((s) => m.parts.find((p) => p.slot === s)).filter((p) => p && !(p.vec && m.vectors.some((v) => v.slots?.includes(p.slot)))).flatMap((p) => (p.all?.length ? p.all : [p.layout ?? p]))
  const shapes = [...painted]
  for (const b of partBoxes) if (b.w > 0.4 && b.h > 0.4 && !shapes.some((q) => same(q, b))) shapes.push({ ...b, rad: Math.min(6, b.w / 2, b.h / 2), part: true })
  shapes.sort((a, b) => b.w * b.h - a.w * a.h)
  // A box rests on the highest larger box it lies in or overlaps (a thumb that overhangs its
  // track sits on it, not under it).
  const meets = (o, q) => o.x < q.x + q.w - 1 && q.x < o.x + o.w - 1 && o.y < q.y + q.h - 1 && q.y < o.y + o.h - 1
  shapes.forEach((q, i) => { q.level = Math.max(0, ...shapes.slice(0, i).filter((o) => has(o, q) || meets(o, q)).map((o) => o.level + 1)); q.z = q.level * T; q.top = q.z + (q.media ? T * 0.6 : T) })
  const support = (box) => shapes.filter((q) => has(q, box, 1.5) || (meets(q, box) && q.w * q.h > box.w * box.h)).sort((a, b) => b.level - a.level)[0] ?? null
  const topAt = (box) => support(box)?.top ?? 0

  // Fit: project the whole thing once at scale 1, then scale it to the figure's size.
  const unit = { origin: [0, 0], scale: 1, azimuth: AZ, elevation: EL }
  const corners = (q, z) => [[q.x, q.y, z], [q.x + q.w, q.y, z], [q.x + q.w, q.y + q.h, z], [q.x, q.y + q.h, z]]
  const pts = [...corners({ x: 0, y: 0, w: m.w, h: m.h }, 0), ...shapes.flatMap((q) => [...corners(q, q.z), ...corners(q, q.top)])].map((p) => K.iso(p, unit))
  const lo = [Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1]))]
  const hi = [Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))]
  const k = Math.min(MAX_K, MAX_W / (hi[0] - lo[0]), MAX_IH / (hi[1] - lo[1]))
  const P = { origin: [-lo[0] * k, -lo[1] * k], scale: k, azimuth: AZ, elevation: EL }
  const sw = (hi[0] - lo[0]) * k, sh = (hi[1] - lo[1]) * k
  const at = (p) => K.iso(p, P)
  const box2 = (list) => { const xs = list.map((p) => p[0]), ys = list.map((p) => p[1]); return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) } }
  // A flat face at height z: the component's own coordinates, mapped onto it.
  const plane = (z) => {
    const o = at([0, 0, z]), u = at([1, 0, z]), v = at([0, 1, z])
    return `matrix(${n(u[0] - o[0], 4)} ${n(u[1] - o[1], 4)} ${n(v[0] - o[0], 4)} ${n(v[1] - o[1], 4)} ${n(o[0])} ${n(o[1])})`
  }

  // Each labelled part: its box on the face it shows on, as drawn.
  const parts = labelSlots.map((s) => m.parts.find((p) => p.slot === s)).filter(Boolean)
  const face = (q) => { const z = Math.max(topAt(q), shapes.find((o) => Math.abs(o.x - q.x) < 1 && Math.abs(o.y - q.y) < 1 && Math.abs(o.w - q.w) < 1 && Math.abs(o.h - q.h) < 1)?.top ?? 0); return corners(q, z).map(at) }
  const placed = parts.map((p) => {
    const all = (p.all?.length ? p.all : [p]).map((q) => ({ q, c: face(q) }))
    const leftmost = all.reduce((a, c) => (Math.min(...c.c.map((v) => v[0])) < Math.min(...a.c.map((v) => v[0])) ? c : a))
    const rightmost = all.reduce((a, c) => (Math.max(...c.c.map((v) => v[0])) > Math.max(...a.c.map((v) => v[0])) ? c : a))
    const lx = Math.min(...leftmost.c.map((v) => v[0])), rx = Math.max(...rightmost.c.map((v) => v[0]))
    return { slot: p.slot, layout: p.layout ?? p, leftmost, rightmost, name: short(p.slot, rootSlot, slug), dl: lx, dr: sw - rx }
  })
  const rootLabel = placed.find((p) => p.slot === rootSlot)
  const rest = placed.filter((p) => p !== rootLabel)
  for (const p of rest) p.side = p.dl <= p.dr ? 'left' : 'right'
  const side = (s) => rest.filter((p) => p.side === s)
  while (Math.abs(side('left').length - side('right').length) > 1) {
    const from = side('left').length > side('right').length ? 'left' : 'right'
    const cost = (p) => (from === 'left' ? p.dr - p.dl : p.dl - p.dr)
    side(from).sort((a, b) => cost(a) - cost(b))[0].side = from === 'left' ? 'right' : 'left'
  }
  // Where each line meets its part: the corner of its face nearest the labels' side, a little in.
  for (const p of rest) {
    const c = (p.side === 'left' ? p.leftmost : p.rightmost).c
    const v = c.reduce((a, b) => (p.side === 'left' ? (b[0] < a[0] ? b : a) : (b[0] > a[0] ? b : a)))
    const mid = [c.reduce((s, q) => s + q[0], 0) / 4, c.reduce((s, q) => s + q[1], 0) / 4]
    const t = Math.min(0.35, 10 / Math.max(1, Math.hypot(mid[0] - v[0], mid[1] - v[1])))
    p.b = box2(c)
    p.ax = v[0] + (mid[0] - v[0]) * t
    p.ay = v[1] + (mid[1] - v[1]) * t
  }
  const dots = []
  for (const p of [...rest].sort((a, b) => a.b.w * a.b.h - b.b.w * b.b.h)) {
    const x0 = p.ax, y0 = p.ay
    for (let i = 1; i < 12 && dots.some(([x, y]) => Math.hypot(x - p.ax, y - p.ay) < 8); i++) { p.ax = x0 + (p.side === 'left' ? 1 : -1) * i * 4; p.ay = y0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 3 }
    dots.push([p.ax, p.ay])
  }
  if (rootLabel) {
    const c = corners({ x: 0, y: 0, w: m.w, h: m.h }, 0).map(at)
    const v = c.reduce((a, b) => (b[0] < a[0] ? b : a))
    rootLabel.side = 'left'; rootLabel.ax = v[0]; rootLabel.ay = v[1]; rootLabel.b = box2(c)
  }
  const all = rootLabel ? [rootLabel, ...rest] : rest
  const widest = (s) => Math.max(0, ...all.filter((p) => p.side === s).map((p) => p.name.length * CHAR))
  const gl = Math.max(widest('left'), 30) + RUN + 12
  const gr = Math.max(widest('right'), 30) + RUN + 12
  const most = Math.max(all.filter((p) => p.side === 'left').length, all.filter((p) => p.side === 'right').length)
  const gap = most > 9 ? 24 : GAP
  const LIFT = 12
  const H = Math.max(sh + PAD * 2 + 24 + LIFT, most * gap + PAD * 2)
  const W = PAD + gl + sw + gr + PAD
  const ox = PAD + gl, oy = (H - sh) / 2 + LIFT / 2
  for (const p of all) p.y = oy + p.ay
  for (const s of ['left', 'right']) {
    const list = all.filter((p) => p.side === s).sort((a, b) => a.y - b.y || (s === 'left' ? a.ax - b.ax : b.ax - a.ax))
    for (let i = 0; i < list.length; i++) list[i].y = Math.max(list[i].y, i ? list[i - 1].y + gap : PAD)
    for (let i = list.length - 1; i >= 0; i--) list[i].y = Math.min(list[i].y, i < list.length - 1 ? list[i + 1].y - gap : H - PAD)
    for (let i = 0; i < list.length; i++) list[i].y = Math.max(list[i].y, i ? list[i - 1].y + gap : PAD)
  }

  // Which parts a box is in, and the smallest of them (the one hovering it names).
  // A part's reach: its box, and what it shows if that spills out of it (a glyph taller than its line).
  const reach = (q) => { const p = m.parts.find((o) => o.slot === q.slot), l = q.layout, x = Math.min(l.x, p.x), y = Math.min(l.y, p.y); return { x, y, w: Math.max(l.x + l.w, p.x + p.w) - x, h: Math.max(l.y + l.h, p.y + p.h) - y } }
  const boxOf = (p) => p.slot === rootSlot ? { x: -1, y: -1, w: m.w + 2, h: m.h + 2 } : reach(p)
  const partsAround = (q) => all.filter((p) => has(boxOf(p), q, 1.5)).sort((a, b) => boxOf(a).w * boxOf(a).h - boxOf(b).w * boxOf(b).h)
  const attrs = (q, minus = []) => {
    const around = partsAround(q), own = around[0]
    const lift = around.filter((p) => !minus.includes(p)).map((p) => p.slot)
    return `${own ? ` data-part="${esc(own.slot)}"` : ''}${lift.length ? ` data-in="${esc(lift.join(' '))}"` : ''}`
  }

  // Flat things (text as rounded bars, drawings as vectors) go on the slab under them.
  const onTop = new Map(), floor = []
  const put = (q, markup) => { const s = support(q); (s ? (onTop.get(s) ?? onTop.set(s, []).get(s)) : floor).push({ q, markup }) }
  for (const t of m.texts) { const h = Math.max(1.6, t.h * 0.26); put(t, `<rect class="ai-text" x="${n(t.x)}" y="${n(t.y + (t.h - h) / 2)}" width="${n(Math.max(3, t.w))}" height="${n(h)}" rx="${n(h / 2)}"/>`) }
  for (const v of m.vectors) put(v, `<svg x="${n(v.x)}" y="${n(v.y)}" width="${n(v.w)}" height="${n(v.h)}" overflow="${v.spills ? 'hidden' : 'visible'}"><svg class="a-vecs" x="${n(v.fx)}" y="${n(v.fy)}" width="${n(v.fw)}" height="${n(v.fh)}" viewBox="${v.view}" preserveAspectRatio="${v.aspect}" overflow="visible">${v.markup}</svg></svg>`)
  const flat = (list, z, under) => list.map(({ q, markup }) => {
    const around = partsAround(q), skip = under ? partsAround(under) : []
    return `<g class="ai-flat"${attrs(q, skip)} transform="${plane(z + 0.05)}">${markup}</g>`
  }).join('')

  // A picture (an image, a video, a canvas): crossed corner to corner, as wireframes do.
  const picture = (q) => {
    if (!q.media || !q.pic || Math.min(q.w, q.h) < 30) return ''
    const [a, b, c, d] = corners({ x: q.x + 0.5, y: q.y + 0.5, w: q.w - 1, h: q.h - 1 }, q.top).map(at)
    return `<path class="ai-crease ai-cross" d="M${n(a[0])} ${n(a[1])}L${n(c[0])} ${n(c[1])}M${n(b[0])} ${n(b[1])}L${n(d[0])} ${n(d[1])}"/>`
  }
  const out = []
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(W)} ${n(H)}" class="anatomy-svg anatomy-iso" data-narrow="${n(ox - 22)} ${n(oy - 22 - LIFT)} ${n(sw + 44)} ${n(sh + 44 + LIFT)}" role="img" aria-label="${esc(`Anatomy of the ${slug.replace(/-/g, ' ')}: ${all.map((p) => p.name).join(', ')}`)}">`)
  out.push(`<g class="a-frame" transform="translate(${n(ox)} ${n(oy)})">`)
  out.push(flat(floor, 0))
  // Back to front within a layer, layer by layer: what lies on a box is drawn after it.
  const order = [...shapes].sort((a, b) => a.level - b.level || K.depthOf([a.x + a.w / 2, a.y + a.h / 2, a.z], P) - K.depthOf([b.x + b.w / 2, b.y + b.h / 2, b.z], P))
  for (const q of order) {
    const plan = { x: q.x, y: q.y, w: q.w, d: q.h, r: Math.max(0, Math.min(q.rad, q.w / 2 - 0.01, q.h / 2 - 0.01)) }
    const paths = K.slabOf(plan, q.z, q.top - q.z, P, q.rad > 2 ? 6 : 2)
    out.push(`<g class="ai-slab${q.media ? ' ai-media' : ''}"${attrs(q)}><path class="ai-fill" d="${paths.fill}"/>${paths.crease ? `<path class="ai-crease" d="${paths.crease}"/>` : ''}<path class="ai-edge" d="${paths.outline}"/>${picture(q)}${flat(onTop.get(q) ?? [], q.top, q)}</g>`)
  }
  out.push('</g>')
  out.push('<g class="a-lines">')
  const bend = new Map()
  for (const s of ['left', 'right']) all.filter((p) => p.side === s && p !== rootLabel).sort((a, b) => (s === 'left' ? b.ax - a.ax : a.ax - b.ax)).forEach((p, i) => bend.set(p, i))
  all.forEach((p, i) => {
    const tx = ox + p.ax, ty = oy + p.ay
    const lx = p.side === 'left' ? ox - RUN : ox + sw + RUN
    const b = bend.get(p) ?? 0
    const bx = p.side === 'left' ? Math.min(ox - 14 - b * 4, tx - 6) : Math.max(ox + sw + 14 + b * 4, tx + 6)
    const d = Math.abs(ty - p.y) < 1.5 ? `M${n(lx)} ${n(p.y)}H${n(tx)}` : `M${n(lx)} ${n(p.y)}H${n(bx)}V${n(ty)}H${n(tx)}`
    out.push(`<path class="a-line" data-part="${esc(p.slot)}" style="--i:${i}" d="${d}"/>`)
    out.push(`<circle class="a-dot" data-part="${esc(p.slot)}" style="--i:${i}" cx="${n(tx)}" cy="${n(ty)}" r="3"/>`)
    out.push(`<text class="a-label" data-part="${esc(p.slot)}" data-n="${i + 1}" style="--i:${i}" x="${n(p.side === 'left' ? lx - 8 : lx + 8)}" y="${n(p.y + 4.5)}" text-anchor="${p.side === 'left' ? 'end' : 'start'}">${esc(p.name)}</text>`)
  })
  out.push('</g>')
  out.push('<g class="a-markers">')
  const taken = []
  all.forEach((p, i) => {
    const x0 = ox + p.ax, y0 = oy + p.ay
    let x = x0, y = y0
    for (let t = 0; t < 40 && taken.some(([a, c]) => Math.hypot(a - x, c - y) < 21); t++) { x += 21; if (x > ox + sw) { x = x0; y += 21 } }
    taken.push([x, y])
    out.push(`<g class="a-marker" data-part="${esc(p.slot)}" style="--i:${i}"><circle cx="${n(x)}" cy="${n(y)}" r="10"/><text x="${n(x)}" y="${n(y)}" text-anchor="middle" dominant-baseline="central">${i + 1}</text></g>`)
  })
  out.push('</g></svg>')
  return { svg: out.join(''), w: Math.round(W), h: Math.round(H), parts: all.map((p) => [p.slot, p.name]) }
}

// ---------------------------------------------------------------- run
const TRIG = '[data-slot$="trigger"], button'
const OPEN = {
  tooltip: ['hover', TRIG], 'hover-card': ['hover', TRIG], 'animated-tooltip': ['hover', '[data-slot="animated-tooltip-item"], [data-slot$="item"]'],
  'hover-preview': ['hover', '[data-slot="hover-preview-item"]'], dock: ['hover', '[data-slot="dock-item"]'], 'image-zoom': ['hover', '[data-slot="image-zoom-image"], img'],
  autocomplete: ['type', 'input'], toaster: ['click', 'button'], sheet: ['click', TRIG], tour: ['click', '[data-slot="tour-start"]'],
  'context-menu': ['context', '[data-slot="context-menu-target"]'], 'radial-menu': ['click', TRIG], lightbox: ['click', '[data-slot="lightbox-tile"]'],
  combobox: ['click', '[data-slot="combobox-trigger"], input'], collapsible: ['click', TRIG], sources: ['click', TRIG], 'notification-bell': ['click', 'button'],
  'expanding-search': ['click', 'button'], 'reaction-bar': ['click', '[data-slot="reaction-bar-add"]'], editable: ['click', '[data-slot="editable-preview"]'],
}
const every = (nodes) => nodes.flatMap((x) => [x.slot, ...every(x.children)]).filter(Boolean)

await mkdir(OUT, { recursive: true })
let made = 0, skipped = 0, fresh = 0
const reload = () => page.goto(`${base}installation/`, { waitUntil: 'networkidle0' })
for (const e of todo) {
  // A fresh page after an overlay was opened (it may stay open) and now and then.
  if (fresh++ >= 25) { await reload(); fresh = 0 }
  const tree = docs[e.slug].anatomy.tree
  const slots = [...new Set(every(tree))]
  const top = [...new Set(tree.map((x) => x.slot).filter(Boolean))]
  const label = slots
  let m = null
  try {
    // What only shows on a real pointer or key: a tooltip on hover, suggestions on typing, a
    // menu on a right click, a chart's tooltip over its plot.
    const [how, sel] = OPEN[e.slug] ?? (e.kind === 'chart' && slots.some((x) => /-tip$/.test(x)) ? ['plot', 'svg'] : [])
    const to = await mount(e.slug, sel ?? null)
    if (to) {
      if (how === 'hover' || how === 'plot') { await page.mouse.move(to[0] - 30, to[1] - 8); await page.mouse.move(to[0], to[1], { steps: 6 }) }
      else await page.mouse.click(to[0], to[1], { button: how === 'context' ? 'right' : 'left' })
      if (how === 'type') await page.keyboard.type('a')
      await new Promise((r) => setTimeout(r, 1100))
    }
    m = await measure(e.slug, slots, top, !!to && how !== 'plot')
    if (to) { await page.mouse.move(2, 2); await page.keyboard.press('Escape') }
  } catch (err) { console.warn(`  ${e.slug}: ${err.message}`) }
  if (!m || m.opened) { await reload(); fresh = 0 }
  const file = join(OUT, `${e.slug}.svg`)
  if (!m || m.parts.length < 1) {
    delete index[e.slug]
    if (existsSync(file)) await rm(file)
    skipped++
    console.log(`  ${e.slug}: no drawing (${m ? `${m.parts.length} part` : 'not found'})`)
    continue
  }
  const d = draw(e.slug, m, label, tree[0].slot)
  await writeFile(file, d.svg)
  index[e.slug] = { w: d.w, h: d.h, hash: hashOf(e.slug) }
  made++
  process.stdout.write(`\r  ${made + skipped}/${todo.length} ${e.slug}                    `)
}
await writeFile(INDEX, `${JSON.stringify(Object.fromEntries(Object.entries(index).sort(([a], [b]) => a.localeCompare(b))), null, 1)}\n`)
console.log(`\nAnatomy: ${made} drawn, ${skipped} without one.`)
await browser.close()
server.close()
