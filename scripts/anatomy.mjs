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
const KINDS = new Set(['ui', 'animated', 'chart', 'primitive'])

// The drawing's measures, in SVG units (the figure shows it at about this size on desktop).
const MAX_W = 540 // the wireframe at most this wide…
const MAX_H = 320 // …and this tall…
const MAX_K = 1.6 // …and a small component drawn at most this much larger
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
  // The component's region: its top-level parts together (an opened overlay: all its parts).
  const tops = scope === document ? slots.flatMap(els) : top.flatMap(els)
  const roots = tops.length ? tops : slots.flatMap(els).slice(0, 1)
  if (!roots.length) return { opened: scope === document, parts: [] }
  const rs = roots.map((e) => e.getBoundingClientRect())
  const R = { x: Math.min(...rs.map((r) => r.left)), y: Math.min(...rs.map((r) => r.top)), r: Math.max(...rs.map((r) => r.right)), b: Math.max(...rs.map((r) => r.bottom)) }
  const clip = (r) => {
    const x = Math.max(r.left, R.x), y = Math.max(r.top, R.y), x1 = Math.min(r.right, R.r), y1 = Math.min(r.bottom, R.b)
    return x1 - x >= 1.5 && y1 - y >= 1.5 ? { x: x - R.x, y: y - R.y, w: x1 - x, h: y1 - y } : null
  }
  const alpha = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return c === 'transparent' ? 0 : 1; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? Number(p[3]) : 1 }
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
  for (const s of slots) { const el = els(s)[0]; const box = el && clip(el.getBoundingClientRect()); if (box) parts.push({ slot: s, ...box }) }
  // Close what was opened.
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  return { w: R.r - R.x, h: R.b - R.y, shapes, texts, parts, vectors, opened: scope === document }
}, slug, slots, top)

// ---------------------------------------------------------------- drawing
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const n = (v) => Math.round(v * 10) / 10
// Short names: the component's own name goes (`slider-thumb` → `thumb`); its top part is `root`.
const short = (slot, root, slug) => (slot === root ? 'root' : slot.startsWith(`${slug}-`) ? slot.slice(slug.length + 1) : slot.startsWith(`${root}-`) ? slot.slice(root.length + 1) : slot).replace(/-/g, ' ')

function spread(list, top, bottom) {
  list.sort((a, b) => a.y - b.y)
  for (let i = 0; i < list.length; i++) list[i].y = Math.max(list[i].y, i ? list[i - 1].y + GAP : top)
  for (let i = list.length - 1; i >= 0; i--) list[i].y = Math.min(list[i].y, i < list.length - 1 ? list[i + 1].y - GAP : bottom)
  for (let i = 0; i < list.length; i++) list[i].y = Math.max(list[i].y, i ? list[i - 1].y + GAP : top)
}

function draw(slug, m, labelSlots, rootSlot) {
  const k = Math.min(MAX_K, MAX_W / m.w, MAX_H / m.h)
  const sw = m.w * k, sh = m.h * k
  // Labels: the root at the top left; the rest to the side their part is nearer, evened out.
  const parts = labelSlots.map((s) => m.parts.find((p) => p.slot === s)).filter(Boolean)
  const placed = parts.map((p) => ({ slot: p.slot, x: p.x, w: p.w, name: short(p.slot, rootSlot, slug), cx: (p.x + p.w / 2) * k, y: (p.y + p.h / 2) * k, side: (p.x + p.w / 2) * k < sw / 2 ? 'left' : 'right' }))
  const rootLabel = placed.find((p) => p.slot === rootSlot)
  const rest = placed.filter((p) => p !== rootLabel)
  const side = (s) => rest.filter((p) => p.side === s)
  while (Math.abs(side('left').length - side('right').length) > 1) {
    const from = side('left').length > side('right').length ? 'left' : 'right'
    side(from).sort((a, b) => Math.abs(a.cx - sw / 2) - Math.abs(b.cx - sw / 2))[0].side = from === 'left' ? 'right' : 'left'
  }
  if (rootLabel) { rootLabel.side = 'left'; rootLabel.y = -2 }
  const all = rootLabel ? [rootLabel, ...rest] : rest
  const widest = (s) => Math.max(0, ...all.filter((p) => p.side === s).map((p) => p.name.length * CHAR))
  const gl = Math.max(widest('left'), 30) + RUN + 12
  const gr = Math.max(widest('right'), 30) + RUN + 12
  // The canvas: tall enough for the labels as well as the wireframe.
  const most = Math.max(all.filter((p) => p.side === 'left').length, all.filter((p) => p.side === 'right').length)
  const H = Math.max(sh + PAD * 2 + 24, most * GAP + PAD * 2)
  const W = PAD + gl + sw + gr + PAD
  const ox = PAD + gl, oy = (H - sh) / 2
  for (const p of all) p.y += oy
  spread(all.filter((p) => p.side === 'left'), PAD, H - PAD)
  spread(all.filter((p) => p.side === 'right'), PAD, H - PAD)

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
    out.push(`<rect class="${cls}"${s.slot ? ` data-part="${esc(s.slot)}"` : ''} x="${n(s.x * k)}" y="${n(s.y * k)}" width="${n(s.w * k)}" height="${n(s.h * k)}" rx="${n(s.rad * k)}"/>`)
  }
  // Vector drawings in their place, at their own coordinates.
  for (const v of m.vectors) {
    out.push(`<svg class="a-vecs" x="${n(v.x * k)}" y="${n(v.y * k)}" width="${n(v.w * k)}" height="${n(v.h * k)}" viewBox="${v.view}" preserveAspectRatio="${v.aspect}" overflow="visible">${v.markup}</svg>`)
  }
  for (const t of m.texts) {
    const h = Math.max(2.5, t.h * k * 0.42)
    out.push(`<rect class="a-text" x="${n(t.x * k)}" y="${n(t.y * k + (t.h * k - h) / 2)}" width="${n(Math.max(3, t.w * k))}" height="${n(h)}" rx="${n(h / 2)}"/>`)
  }
  out.push('</g>')
  // Leader lines and labels, in the gutters.
  out.push('<g class="a-lines">')
  // Each line on a side bends at its own x (the part nearest the gutter bends nearest it).
  const order = (s) => all.filter((p) => p.side === s).sort((a, b) => (s === 'left' ? a.x - b.x : b.x + b.w - (a.x + a.w)))
  const bend = new Map([...order('left').map((p, i) => [p, i]), ...order('right').map((p, i) => [p, i])])
  all.forEach((p, i) => {
    const isRoot = p === rootLabel
    const part = m.parts.find((q) => q.slot === p.slot)
    const px = ox + (p.side === 'left' ? part.x : part.x + part.w) * k
    // Where the line meets the part: its near edge, at the label's height where it can.
    const bt = oy + part.y * k
    const bb = oy + (part.y + part.h) * k
    const ty = isRoot ? oy - 8 : Math.min(Math.max(p.y, bt + 3), bb - 3)
    const tx = isRoot ? ox - 8 : px
    const lx = p.side === 'left' ? ox - RUN : ox + sw + RUN
    const bx = p.side === 'left' ? Math.min(ox - 12 - bend.get(p) * 6, tx - 4) : Math.max(ox + sw + 12 + bend.get(p) * 6, tx + 4)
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
    const part = m.parts.find((q) => q.slot === p.slot)
    // On the part's top-left corner, kept inside the outline; moved along when two would touch.
    let x = ox + (p === rootLabel ? -8 : part.x * k + 4), y = oy + (p === rootLabel ? -8 : part.y * k + 4)
    for (let t = 0; t < 40 && taken.some(([a, b]) => Math.hypot(a - x, b - y) < 21); t++) {
      x += 21
      if (x > ox + sw) { x = ox + (p === rootLabel ? -8 : part.x * k + 4); y += 21 }
    }
    taken.push([x, y])
    out.push(`<g class="a-marker" data-part="${esc(p.slot)}" style="--i:${i}"><circle cx="${n(x)}" cy="${n(y)}" r="10"/><text x="${n(x)}" y="${n(y + 4)}" text-anchor="middle">${i + 1}</text></g>`)
  })
  out.push('</g></svg>')
  return { svg: out.join(''), w: Math.round(W), h: Math.round(H), parts: all.map((p) => [p.slot, p.name]) }
}

// ---------------------------------------------------------------- run
const bfs = (nodes, max = 10) => {
  const out = []
  const q = [...nodes]
  while (q.length && out.length < max) { const x = q.shift(); if (x.slot && !out.includes(x.slot)) out.push(x.slot); q.push(...x.children) }
  return out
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
  const label = bfs(tree)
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
