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
await page.evaluateOnNewDocument(() => { document.cookie = 'uv-theme=light; Path=/' })
await page.goto(`${base}installation/`, { waitUntil: 'networkidle0' })

/** Everything the drawing needs, measured in the page. */
const measure = (slug, slots, top) => page.evaluate(async (slug, slots, top) => {
  await window.__uvShot(slug)
  const frame = document.querySelector('#uv-shot .frame')
  // A frame about as wide as the docs' demo stage, so a fluid component isn't stretched thin.
  frame.style.width = '480px'
  frame.style.maxWidth = 'none'
  for (const c of frame.querySelectorAll('[data-slot="controls"]')) c.style.display = 'none'
  await document.fonts.ready
  await new Promise((r) => setTimeout(r, 900))
  const visible = (el) => {
    const r = el.getBoundingClientRect()
    const cs = getComputedStyle(el)
    return r.width >= 2 && r.height >= 2 && cs.visibility !== 'hidden' && cs.display !== 'none' && Number(cs.opacity) > 0.05
  }
  const found = (scope) => slots.filter((s) => [...scope.querySelectorAll(`[data-slot="${s}"]`)].some(visible))
  let scope = frame
  // An overlay shows little while closed: open it, and measure the page (its content may sit in
  // a layer outside the frame).
  // A part that pops up (a select's list, a menu) is drawn open, as is an overlay.
  const popup = slots.some((s) => /-(content|popup|popover|positioner|listbox|menu|dropdown|options)$/.test(s) && ![...frame.querySelectorAll(`[data-slot="${s}"]`)].some(visible))
  if (found(frame).length < 2 || popup) {
    const trigger = [...frame.querySelectorAll('[data-slot$="trigger"], button')].find(visible)
    if (trigger) {
      trigger.click()
      await new Promise((r) => setTimeout(r, 900))
      scope = document
    }
  }
  // A layer over the whole page (an overlay's backdrop) is not part of the drawing.
  const huge = (el) => { const r = el.getBoundingClientRect(); return r.width * r.height > innerWidth * innerHeight * 0.6 }
  const els = (s) => [...scope.querySelectorAll(`[data-slot="${s}"]`)].filter((e) => visible(e) && !huge(e))
  const alpha = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return c === 'transparent' ? 0 : 1; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? Number(p[3]) : 1 }
  const painted = (el) => {
    if (/^(svg|img|canvas|video|picture|input|textarea|select|button|hr)$/i.test(el.tagName)) return true
    const cs = getComputedStyle(el)
    return alpha(cs.backgroundColor) > 0.04 || cs.backgroundImage !== 'none' || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderBottomWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0 || cs.boxShadow !== 'none'
  }
  // What a part shows: its own box if it paints one; otherwise the text, boxes and pictures
  // inside it (a label's text, not the whole row it spans), so a line points at something seen.
  const shown = (el) => {
    const r = el.getBoundingClientRect()
    if (painted(el)) return r
    const rs = []
    const walk = (node) => {
      for (const c of node.childNodes) {
        if (c.nodeType === 3) {
          if (!c.textContent.trim()) continue
          const range = document.createRange(); range.selectNodeContents(c)
          for (const t of range.getClientRects()) if (t.width > 1 && t.height > 1) rs.push(t)
        } else if (c.nodeType === 1 && visible(c)) {
          if (painted(c)) rs.push(c.getBoundingClientRect())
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
    return x1 - x >= 1.5 && y1 - y >= 1.5 ? { x: x - R.x, y: y - R.y, w: x1 - x, h: y1 - y } : null
  }
  const shapes = []
  const seen = new Set()
  const add = (el, slot) => {
    if (seen.has(el) || shapes.length > 260) return
    seen.add(el)
    const box = clip(el.getBoundingClientRect())
    if (!box) return
    const cs = getComputedStyle(el)
    const filled = alpha(cs.backgroundColor) > 0.04 || cs.backgroundImage !== 'none' || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderBottomWidth) > 0 || cs.boxShadow !== 'none'
    const media = /^(svg|img|canvas|video|picture)$/i.test(el.tagName)
    shapes.push({ slot, ...box, rad: Math.min(parseFloat(cs.borderTopLeftRadius) || 0, box.w / 2, box.h / 2), filled, media })
  }
  for (const s of slots) for (const el of els(s)) add(el, s)
  // Inner boxes and media without a slot still shape the drawing (an icon, a card's surface).
  for (const root of roots) for (const el of root.querySelectorAll('*')) {
    if (el.hasAttribute('data-slot') || !visible(el)) continue
    const media = /^(svg|img|canvas|video)$/i.test(el.tagName)
    if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue
    const cs = getComputedStyle(el)
    if (media || alpha(cs.backgroundColor) > 0.04 || parseFloat(cs.borderTopWidth) > 0) add(el, null)
  }
  // Drawings (a chart's lines and areas): their shapes, as vectors, in the drawing's place.
  const GEOM = ['d', 'points', 'x', 'y', 'width', 'height', 'cx', 'cy', 'r', 'rx', 'ry', 'x1', 'y1', 'x2', 'y2', 'transform']
  const vectors = []
  for (const root of roots) for (const svg of root.querySelectorAll('svg')) {
    const r = svg.getBoundingClientRect()
    const box = clip(r)
    if (!box || r.width < 48 || r.height < 32 || !visible(svg)) continue
    const vb = svg.viewBox?.baseVal
    const view = vb && vb.width ? `${vb.x} ${vb.y} ${vb.width} ${vb.height}` : `0 0 ${r.width} ${r.height}`
    const items = []
    for (const g of svg.querySelectorAll('path, line, polyline, polygon, rect, circle, ellipse')) {
      if (!visible(g) && g.tagName !== 'path') continue
      const cs = getComputedStyle(g)
      const fill = cs.fill !== 'none' && alpha(cs.fill) > 0.04 && !/url\(/.test(cs.fill) ? 1 : /url\(/.test(cs.fill) ? 0.5 : 0
      const stroke = cs.stroke !== 'none' && parseFloat(cs.strokeWidth) > 0 ? 1 : 0
      if (!fill && !stroke) continue
      const attrs = GEOM.filter((a) => g.hasAttribute(a)).map((a) => `${a}="${g.getAttribute(a).replace(/"/g, '')}"`).join(' ')
      items.push(`<${g.tagName.toLowerCase()} class="a-vec${fill === 1 ? ' a-vec-fill' : fill ? ' a-vec-soft' : ''}${stroke ? ' a-vec-line' : ''}" ${attrs}/>`)
    }
    const markup = items.join('')
    if (items.length && markup.length < 40000) vectors.push({ ...box, view, markup, aspect: svg.getAttribute('preserveAspectRatio') ?? 'xMidYMid meet' })
  }
  // Text, as bars: one per line box of each text node.
  const texts = []
  for (const root of roots) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    for (let n = walker.nextNode(); n && texts.length < 320; n = walker.nextNode()) {
      if (!n.textContent.trim() || !n.parentElement || !visible(n.parentElement) || n.parentElement.closest('svg')) continue
      const range = document.createRange()
      range.selectNodeContents(n)
      for (const r of range.getClientRects()) { const b = clip(r); if (b && b.w > 2) texts.push(b) }
    }
  }
  // Each part to label: its first visible instance.
  const parts = []
  for (const s of slots) {
    const el = els(s)[0]
    const box = el && clip(el.getBoundingClientRect())
    const seen = el && clip(shown(el))
    // Every instance, so a line can reach the one nearest its label (the last of a row of items).
    const all = els(s).slice(0, 24).map((e) => clip(shown(e))).filter(Boolean)
    if (box && seen) parts.push({ slot: s, ...seen, layout: box, all })
  }
  // Close what was opened.
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  return { w: R.r - R.x, h: R.b - R.y, shapes, texts, parts, vectors, opened: scope === document }
}, slug, slots, top)

// ---------------------------------------------------------------- drawing
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const n = (v) => Math.round(v * 10) / 10
// Short names: the component's own name goes (`slider-thumb` → `thumb`); its top part is `root`.
const short = (slot, root, slug) => (slot === root ? 'root' : slot.startsWith(`${slug}-`) ? slot.slice(slug.length + 1) : slot.startsWith(`${root}-`) ? slot.slice(root.length + 1) : slot).replace(/-/g, ' ')

function draw(slug, m, labelSlots, rootSlot) {
  const k = Math.min(MAX_K, MAX_W / m.w, MAX_H / m.h)
  const sw = m.w * k, sh = m.h * k
  // Every part that shows, each labelled once. A part that shows exactly what another shows (a
  // wrapper around one child) shares its spot, so its dot moves along a little.
  const parts = labelSlots.map((s) => m.parts.find((p) => p.slot === s)).filter(Boolean)
  const scaled = (q) => ({ x: q.x * k, y: q.y * k, w: q.w * k, h: q.h * k })
  const placed = parts.map((p) => {
    const b = scaled(p)
    const all = (p.all?.length ? p.all : [p]).map(scaled)
    const leftmost = all.reduce((a, c) => (c.x < a.x ? c : a))
    const rightmost = all.reduce((a, c) => (c.x + c.w > a.x + a.w ? c : a))
    return { slot: p.slot, b, leftmost, rightmost, name: short(p.slot, rootSlot, slug), dl: leftmost.x, dr: sw - (rightmost.x + rightmost.w) }
  })
  const rootLabel = placed.find((p) => p.slot === rootSlot)
  const rest = placed.filter((p) => p !== rootLabel)
  // The side: the gutter its nearest instance is closer to; then evened out, moving the parts
  // that lose least by it first.
  for (const p of rest) p.side = p.dl <= p.dr ? 'left' : 'right'
  const side = (s) => rest.filter((p) => p.side === s)
  while (Math.abs(side('left').length - side('right').length) > 1) {
    const from = side('left').length > side('right').length ? 'left' : 'right'
    const cost = (p) => (from === 'left' ? p.dr - p.dl : p.dl - p.dr)
    side(from).sort((a, b) => cost(a) - cost(b))[0].side = from === 'left' ? 'right' : 'left'
  }
  // Where each line meets its part: the edge of its nearest instance facing its labels, at that
  // instance's middle; parts with the same spot there take turns along the edge.
  for (const p of rest) {
    p.b = p.side === 'left' ? p.leftmost : p.rightmost
    p.ax = p.side === 'left' ? p.b.x : p.b.x + p.b.w
    p.ay = p.b.y + p.b.h / 2
  }
  // Two dots never sit on each other: a later one moves along its edge (or inward, on a short
  // part) until it is clear.
  const dots = []
  for (const p of [...rest].sort((a, b) => a.b.w * a.b.h - b.b.w * b.b.h)) {
    const x0 = p.ax, y0 = p.ay
    for (let i = 1; i < 12 && dots.some(([x, y]) => Math.hypot(x - p.ax, y - p.ay) < 8); i++) {
      const dy = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 9
      if (Math.abs(dy) < p.b.h / 2 - 2) { p.ax = x0; p.ay = y0 + dy }
      else { p.ay = y0; p.ax = x0 + (p.side === 'left' ? 1 : -1) * Math.ceil(i / 2) * 9 }
    }
    dots.push([p.ax, p.ay])
  }
  if (rootLabel) { rootLabel.side = 'left'; rootLabel.ax = -8; rootLabel.ay = -8 }
  const all = rootLabel ? [rootLabel, ...rest] : rest
  const widest = (s) => Math.max(0, ...all.filter((p) => p.side === s).map((p) => p.name.length * CHAR))
  const gl = Math.max(widest('left'), 30) + RUN + 12
  const gr = Math.max(widest('right'), 30) + RUN + 12
  const most = Math.max(all.filter((p) => p.side === 'left').length, all.filter((p) => p.side === 'right').length)
  const gap = most > 9 ? 24 : GAP
  const H = Math.max(sh + PAD * 2 + 24, most * gap + PAD * 2)
  const W = PAD + gl + sw + gr + PAD
  const ox = PAD + gl, oy = (H - sh) / 2
  // Labels in each column, in the order of their parts from top to bottom, as level with them
  // as the column allows.
  for (const p of all) p.y = oy + p.ay
  if (rootLabel) rootLabel.y = oy - 8
  for (const s of ['left', 'right']) {
    const list = all.filter((p) => p.side === s).sort((a, b) => a.y - b.y || (s === 'left' ? a.ax - b.ax : b.ax - a.ax))
    for (let i = 0; i < list.length; i++) list[i].y = Math.max(list[i].y, i ? list[i - 1].y + gap : PAD)
    for (let i = list.length - 1; i >= 0; i--) list[i].y = Math.min(list[i].y, i < list.length - 1 ? list[i + 1].y - gap : H - PAD)
    for (let i = 0; i < list.length; i++) list[i].y = Math.max(list[i].y, i ? list[i - 1].y + gap : PAD)
  }

  const out = []
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(W)} ${n(H)}" class="anatomy-svg" data-narrow="${n(ox - 22)} ${n(oy - 22)} ${n(sw + 44)} ${n(sh + 44)}" role="img" aria-label="${esc(`Anatomy of the ${slug.replace(/-/g, ' ')}: ${all.map((p) => p.name).join(', ')}`)}">`)
  // The wireframe: bigger shapes first, deeper ones lighter on top.
  const shapes = [...m.shapes].sort((a, b) => b.w * b.h - a.w * a.h)
  const depth = (s) => shapes.filter((o) => o !== s && o.x <= s.x + 0.5 && o.y <= s.y + 0.5 && o.x + o.w >= s.x + s.w - 0.5 && o.y + o.h >= s.y + s.h - 0.5).length
  out.push(`<g class="a-frame" transform="translate(${n(ox)} ${n(oy)})">`)
  out.push(`<rect class="a-outline" x="-8" y="-8" width="${n(sw + 16)}" height="${n(sh + 16)}" rx="10"/>`)
  for (const s of shapes) {
    if (!s.filled && !s.media) continue
    // An svg drawn as vectors needs no box behind it.
    if (s.media && m.vectors.some((v) => Math.abs(v.x - s.x) < 1 && Math.abs(v.y - s.y) < 1 && Math.abs(v.w - s.w) < 1)) continue
    const cls = s.media ? 'a-media' : `a-shape a-d${Math.min(depth(s), 3)}`
    out.push(`<rect class="${cls}" x="${n(s.x * k)}" y="${n(s.y * k)}" width="${n(s.w * k)}" height="${n(s.h * k)}" rx="${n(s.rad * k)}"/>`)
  }
  for (const v of m.vectors) {
    out.push(`<svg class="a-vecs" x="${n(v.x * k)}" y="${n(v.y * k)}" width="${n(v.w * k)}" height="${n(v.h * k)}" viewBox="${v.view}" preserveAspectRatio="${v.aspect}" overflow="visible">${v.markup}</svg>`)
  }
  for (const t of m.texts) {
    const h = Math.max(2.5, t.h * k * 0.42)
    out.push(`<rect class="a-text" x="${n(t.x * k)}" y="${n(t.y * k + (t.h * k - h) / 2)}" width="${n(Math.max(3, t.w * k))}" height="${n(h)}" rx="${n(h / 2)}"/>`)
  }
  // Each part's outline, shown while its label is hovered.
  // Bigger first, so hovering the drawing finds the smallest part under the pointer; the root's
  // is the whole outline.
  const hits = all.map((p) => (p === rootLabel ? { slot: p.slot, x: -6, y: -6, w: sw + 12, h: sh + 12, r: 9 } : { slot: p.slot, x: p.b.x - 2, y: p.b.y - 2, w: p.b.w + 4, h: p.b.h + 4, r: 5 }))
  for (const h of hits.sort((a, b) => b.w * b.h - a.w * a.h)) {
    out.push(`<rect class="a-hit" data-part="${esc(h.slot)}" x="${n(h.x)}" y="${n(h.y)}" width="${n(h.w)}" height="${n(h.h)}" rx="${h.r}"/>`)
  }
  out.push('</g>')
  // Leader lines and labels, in the gutters.
  out.push('<g class="a-lines">')
  // On a side, each line bends at its own x: the one reaching furthest in bends nearest the
  // drawing, so no two vertical runs share a column.
  const bend = new Map()
  for (const s of ['left', 'right']) {
    all.filter((p) => p.side === s && p !== rootLabel).sort((a, b) => (s === 'left' ? b.ax - a.ax : a.ax - b.ax)).forEach((p, i) => bend.set(p, i))
  }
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
  // Narrow figures: numbered markers on the parts instead (the page lists the names below).
  out.push('<g class="a-markers">')
  const taken = []
  all.forEach((p, i) => {
    const x0 = ox + (p === rootLabel ? -8 : p.b.x + 4), y0 = oy + (p === rootLabel ? -8 : p.b.y + 4)
    let x = x0, y = y0
    for (let t = 0; t < 40 && taken.some(([a, c]) => Math.hypot(a - x, c - y) < 21); t++) {
      x += 21
      if (x > ox + sw) { x = x0; y += 21 }
    }
    taken.push([x, y])
    out.push(`<g class="a-marker" data-part="${esc(p.slot)}" style="--i:${i}"><circle cx="${n(x)}" cy="${n(y)}" r="10"/><text x="${n(x)}" y="${n(y)}" text-anchor="middle" dominant-baseline="central">${i + 1}</text></g>`)
  })
  out.push('</g></svg>')
  return { svg: out.join(''), w: Math.round(W), h: Math.round(H), parts: all.map((p) => [p.slot, p.name]) }
}

// ---------------------------------------------------------------- run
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
  try { m = await measure(e.slug, slots, top) } catch (err) { console.warn(`  ${e.slug}: ${err.message}`) }
  if (!m || m.opened) { await reload(); fresh = 0 }
  const file = join(OUT, `${e.slug}.svg`)
  if (!m || m.parts.length < 2) {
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
