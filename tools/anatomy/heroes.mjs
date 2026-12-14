// Page heroes: a hairline isometric drawing of the component itself at the top of its page
// (geometry from the Anatomy kit, MIT, in ./kit). Outlines only; the active part is drawn
// bright. Hovering the band plays the component's own interaction in pure CSS: a group with
// `--to` moves there, `data-on="rest"` parts are bright at rest and `data-on="hover"` parts on
// hover, a range with `--at`/`--to-at` grows, and a pointer appears over what it acts on.
// `pnpm heroes` writes apps/site/public/hero/<slug>.svg and apps/site/data/heroes.json.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as k from './kit/iso-kit.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const OUT = join(HERE, '../../apps/site/public/hero')
const W = 640, H = 300

// ---- drawing helpers -------------------------------------------------------------------
function kit(points, opts = {}) {
  const P = k.fitProjection(points, W, H, { pad: 46, azimuth: 45, elevation: 30, ...opts })
  const at = (p) => k.iso(p, P).map((v) => +v.toFixed(1))
  /** A solid: paper fill, the outline and the crease where top meets the sides. */
  const solid = (paths, { on, crease = true } = {}) =>
    `<g class="h-solid"${on ? ` data-on="${on}"` : ''}><path class="h-fill" d="${paths.fill}"/>${crease && paths.crease ? `<path class="h-crease" d="${paths.crease}"/>` : ''}<path class="h-edge" d="${paths.outline}"/></g>`
  const slab = (plan, z, h, o) => solid(k.slabOf(plan, z, h, P, 10), o)
  const puck = (x, y, r, z, h, o) => solid(k.cylinder(x, y, r, z, h, P, 64), o)
  const line = (d, { on, faint, cls = '' } = {}) => `<path class="h-line${faint ? ' h-faint' : ''}${cls ? ` ${cls}` : ''}"${on ? ` data-on="${on}"` : ''} d="${d}"/>`
  const dot = ([x, y], { on } = {}) => `<circle class="h-dot"${on ? ` data-on="${on}"` : ''} cx="${x}" cy="${y}" r="1.6"/>`
  /** A group that moves by a world offset on hover (and optionally sits at another at rest). */
  const move = (to, body, from = [0, 0, 0]) => {
    const t = (o) => { const [a, b] = k.iso(o, P), [c, d] = k.iso([0, 0, 0], P); return `translate(${(a - c).toFixed(2)}px, ${(b - d).toFixed(2)}px)` }
    return `<g class="h-move" style="--from: ${t(from)}; --to: ${t(to)}">${body}</g>`
  }
  /** The pointer, tip at a world point, shown on hover. */
  const cursor = (p) => {
    const [x, y] = at(p)
    return `<g class="h-cursor" transform="translate(${x} ${y})"><path d="M0 0 L0 17 L4.6 12.6 L7.6 19.4 L10.6 18.1 L7.7 11.4 L13.6 11.4 Z"/></g>`
  }
  return { P, at, solid, slab, puck, line, dot, move, cursor }
}

const svg = (label, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${body.join('')}</svg>\n`

// ---- the heroes ------------------------------------------------------------------------
const HEROES = {
  // Three buttons on a tray: large (the primary, lit at rest), default and icon. On hover the
  // pointer presses the default one: it sinks and lights.
  button() {
    const TRAY = { x: -86, y: -24, w: 172, d: 48, r: 14 }
    const BTN = [
      { x: -74, y: -15, w: 66, d: 30, r: 9, h: 11 },
      { x: -2, y: -12, w: 46, d: 24, r: 8, h: 8 },
      { x: 52, y: -12, w: 24, d: 24, r: 8, h: 7 },
    ]
    const g = kit([...k.boxCorners(TRAY, 0, 16)])
    const top = (b, dz = 0) => 4 + b.h + dz
    const face = (b, i, on) => {
      const z = top(b), cy = b.y + b.d / 2, out = [g.slab(b, 4, b.h, { on })]
      if (i < 2) out.push(g.line(k.lineOnTop([b.x + (i ? 13 : 24), cy], [b.x + b.w - (i ? 13 : 12), cy], z, g.P), { on }))
      if (i !== 1) out.push(g.dot(g.at([i ? b.x + b.w / 2 : b.x + 13, cy, z]), { on }))
      return out.join('')
    }
    return svg('Three buttons on a tray: large, default and icon sizes. Hover to press one.', [
      g.slab(TRAY, 0, 4),
      g.line(k.planOutline(k.insetPlan(TRAY, 4), 4, g.P, 10), { faint: true }),
      face(BTN[0], 0, 'rest'),
      g.move([0, 0, -2.6], face(BTN[1], 1, 'hover')),
      face(BTN[2], 2),
      g.cursor([BTN[1].x + 30, BTN[1].y + 16, top(BTN[1]) - 2.6]),
    ])
  },

  // A track and a knob. On hover the knob slides across and the track lights: checked.
  switch() {
    const TRACK = { x: -56, y: -24, w: 112, d: 48, r: 22 }, R = 19, OFF = -32, ON = 32
    const g = kit([...k.boxCorners(TRACK, 0, 22)])
    return svg('A switch: a track and a knob. Hover to slide it on.', [
      g.slab(TRACK, 0, 9, { on: 'hover' }),
      g.line(k.planOutline(k.insetPlan(TRACK, 5), 9, g.P, 10), { faint: true }),
      g.move([ON - OFF, 0, 0], g.puck(OFF, 0, R, 9, 9, { on: 'rest' }) + g.line(k.ring(OFF, 0, R - 7, 18, g.P, 48), { faint: true })),
      g.cursor([ON - 4, 6, 18]),
    ])
  },

  // A rail with a range and a thumb on ticks. On hover the thumb travels and the range grows.
  slider() {
    const BASE = { x: -112, y: -26, w: 224, d: 52, r: 12 }, X0 = -92, X1 = 92, FROM = 0.3, TO = 0.78
    const g = kit([...k.boxCorners(BASE, 0, 22)])
    const x = (t) => X0 + (X1 - X0) * t
    const ticks = []
    for (let i = 0; i <= 10; i++) ticks.push(k.lineOnTop([x(i / 10), 12], [x(i / 10), i % 5 ? 15 : 18], 4, g.P))
    return svg('A slider: a rail, a filled range and a thumb over a ruler. Hover to move it.', [
      g.slab(BASE, 0, 4),
      g.line(ticks.join(''), { faint: true }),
      g.slab({ x: X0 - 6, y: -5, w: X1 - X0 + 12, d: 10, r: 5 }, 4, 3),
      `<path class="h-line h-range" pathLength="1" style="--at: ${1 - FROM}; --to-at: ${1 - TO}" d="${k.lineOnTop([X0, 0], [X1, 0], 7, g.P)}"/>`,
      g.move([x(TO) - x(FROM), 0, 0], g.puck(x(FROM), 0, 11, 7, 7, { on: 'rest' }) + g.line(k.ring(x(FROM), 0, 5, 14, g.P, 40), { faint: true })),
      g.cursor([x(TO) + 3, 6, 14]),
    ])
  },

  // Four headers in a list; the open one shows its panel and pushes the rest down. On hover
  // the third opens and the first closes (one open at a time).
  accordion() {
    const BASE = { x: -70, y: -66, w: 140, d: 150, r: 12 }, ROW = 20, GAP = 6, PANEL = 34
    const g = kit([...k.boxCorners(BASE, 0, 12)], { azimuth: 40 })
    const y0 = BASE.y + 10
    const header = (i, on) => {
      const plan = { x: -60, y: 0, w: 120, d: ROW, r: 6 }
      return g.slab(plan, 3, 6, { on }) + g.line(k.lineOnTop([-48, ROW / 2], [-48 + 46 - i * 6, ROW / 2], 9, g.P), { on }) + g.dot(g.at([46, ROW / 2, 9]), { on })
    }
    const panel = (cls) => {
      const plan = { x: -56, y: ROW + 2, w: 112, d: PANEL - 6, r: 5 }
      const rows = [0, 1, 2].map((r) => k.lineOnTop([-46, ROW + 10 + r * 7], [-46 + [80, 64, 72][r], ROW + 10 + r * 7], 4.6, g.P)).join('')
      return `<g class="${cls}">${g.slab(plan, 3, 1.6)}${g.line(rows, { faint: true })}</g>`
    }
    // Rows sit at y0 + i·(ROW + GAP), plus PANEL below an open one. Rest: row 0 open. Hover: row 2.
    const place = (i, open) => [0, y0 + i * (ROW + GAP) + (open !== null && i > open ? PANEL : 0), 0]
    const rows = [0, 1, 2, 3].map((i) => {
      const a = place(i, 0), b = place(i, 2)
      const body = header(i, i === 0 ? 'rest' : i === 2 ? 'hover' : undefined) + (i === 0 ? panel('h-show-rest') : i === 2 ? panel('h-show-hover') : '')
      return g.move(b, body, a)
    })
    return svg('An accordion: four headers, one open with its panel. Hover to open another.', [
      g.slab(BASE, 0, 3),
      ...rows,
      g.cursor([30, y0 + 2 * (ROW + GAP) + 12, 9]),
    ])
  },
}

mkdirSync(OUT, { recursive: true })
const only = process.argv.slice(2), index = {}
for (const [slug, draw] of Object.entries(HEROES)) {
  if (only.length && !only.includes(slug)) continue
  const out = draw()
  writeFileSync(join(OUT, `${slug}.svg`), out)
  index[slug] = [W, H]
  console.log(`hero/${slug}: ${(out.length / 1024).toFixed(1)} KB`)
}
writeFileSync(join(HERE, '../../apps/site/data/heroes.json'), JSON.stringify(Object.keys(HEROES).sort(), null, 0) + '\n')
