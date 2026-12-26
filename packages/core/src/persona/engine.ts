// The Persona engine: one pointer, one loop, for every avatar on the page. An avatar at rest is an
// `<img>` with an SVG in it and costs nothing. It gets a canvas when it moves, and a frame that would
// shift nothing by a third of a pixel isn't drawn.
import { INK, TAU, W, brand, canvasPen, f, genes, h, linear, puff, soft, svgPen, syl, type Art, type Knob, type Palette, type Pen, type PersonaStatus, type PersonaStyle, type Pose, type Traits } from './kit'
import { clay } from './clay'

const { abs, ceil, cos, hypot, max, min, round, sin, PI } = Math

export type PersonaFrame = 'circle' | 'squircle' | 'square' | 'hexagon' | 'scallop' | 'clover' | 'shield' | 'arch' | 'drop'
export type PersonaLook = {
  name: string
  variant?: string | PersonaStyle
  status?: PersonaStatus
  /** How loud, 0 to 1, while talking. Without it the mouth makes its own rhythm. */
  level?: number
  traits?: Traits
  brand?: string
  colors?: string[]
  frame?: PersonaFrame
  finish?: 'flat' | 'soft' | 'glossy'
  ring?: number
  popOut?: boolean
  transparent?: boolean
  motion?: 'hover' | 'always'
  gaze?: number
  hover?: number
  bounce?: number
  speed?: number
}

// ---- styles by name
const known = /* @__PURE__ */ new Map<string, PersonaStyle>()
/** Lets `variant` be a name anywhere in the app: `addPersonaStyles(orb, halo)`, once. */
export function addPersonaStyles(...styles: PersonaStyle[]) {
  for (const s of styles) known.set(s.name, s)
}
const missed = /* @__PURE__ */ new Set<string>()
const styleOf = (v: PersonaLook['variant']): PersonaStyle => {
  if (typeof v === 'object') return v
  if (!v || v === 'clay') return clay
  const style = known.get(v)
  if (!style && !missed.has(v)) {
    missed.add(v)
    console.warn(`Persona: "${v}" isn't loaded, so clay is shown. Import it from '@uispace/core/persona-styles' and pass it as the variant, or give it to addPersonaStyles().`)
  }
  return style ?? clay
}

// ---- frames
const poly = (n: number, r = 50, o = -PI / 2) => `M${Array.from({ length: n }, (_, i) => `${f(50 + cos(o + (i * TAU) / n) * r)} ${f(50 + sin(o + (i * TAU) / n) * r)}`).join('L')}Z`
const petals = (n: number, d: number) => `M${Array.from({ length: 72 }, (_, i) => { const a = (i / 72) * TAU, r = 50 - d + d * cos(n * a); return `${f(50 + cos(a) * r)} ${f(50 + sin(a) * r)}` }).join('L')}Z`
export const PERSONA_FRAMES: Record<PersonaFrame, string> = /* @__PURE__ */ (() => ({
  circle: 'M0 50a50 50 0 1 0 100 0a50 50 0 1 0 -100 0Z',
  squircle: 'M50 0C88 0 100 12 100 50S88 100 50 100S0 88 0 50S12 0 50 0Z',
  square: 'M0 9Q0 0 9 0H91Q100 0 100 9V91Q100 100 91 100H9Q0 100 0 91Z',
  hexagon: poly(6),
  scallop: petals(12, 3.2),
  clover: petals(4, 7),
  shield: 'M50 0C64 8 82 11 96 11V50C96 76 76 92 50 100C24 92 4 76 4 50V11C18 11 36 8 50 0Z',
  arch: 'M4 100V46A46 46 0 0 1 96 46V100Z',
  drop: 'M0 50A50 50 0 0 1 50 0H92Q100 0 100 8V50A50 50 0 0 1 0 50Z',
}))()

// ---- one picture
type Built = { art: Art; colors: Palette; knobs: Record<string, Knob>; palette: string | null }
/** The drawing for a name, with every trait it read: what the settings of this style are. */
export function buildPersona(o: PersonaLook): Built {
  const g = genes(o.name, o.traits)
  const own = o.colors && o.colors.length > 4
  const palette = own || o.brand ? null : g.pick('palette', Object.keys(INK))
  const colors = own ? (o.colors!.slice(0, 5) as Palette) : o.brand ? brand(o.brand) : INK[palette!]
  const art = styleOf(o.variant).art(g, colors)
  const knobs = { ...g.knobs }
  delete knobs.palette
  return { art, colors, knobs, palette }
}
export const PERSONA_PALETTES: Record<string, Palette> = INK

const sheen = /* @__PURE__ */ (() => ({ top: linear([[0, `${W}c8`], [0.5, `${W}3a`], [1, `${W}00`]]), low: soft('#000000', 0.42), up: soft(W, 0.5) }))()
const polish = (p: Pen, frame: string, how: PersonaLook['finish'], s: Pose) => {
  if (!how || how === 'flat') return
  puff(p, 50, 118, 88, 52, sheen.low)
  puff(p, 32 - s.lx * 10, 14 - s.ly * 10, 58, 36, sheen.up, -18)
  if (how !== 'glossy') return
  // A bright cap of reflected light that slides against the pointer.
  p.in(50 - s.lx * 3, 23 - s.ly * 3, 0, 40, 21)
  p.in(0, 0, 90)
  p.c(0, 0, 1, sheen.top)
  p.out()
  p.out()
  p.d(frame, null, `${W}66`, 3.2)
}
const paint = (p: Pen, m: Built, o: PersonaLook, s: Pose) => {
  const frame = PERSONA_FRAMES[o.frame ?? 'circle'] ?? PERSONA_FRAMES.circle
  const { art, colors } = m
  const clear = o.transparent && art.face
  p.in(0, 0)
  if (o.ring) {
    p.d(frame, colors[1])
    p.in(0, 0, 0, 0.93 - o.ring * 0.03, undefined, 50, 50)
    p.d(frame, colors[4])
    p.in(0, 0, 0, 0.95, undefined, 50, 50)
  }
  if (o.popOut && art.pop) {
    p.in(0, 0, 0, 0.8, 0.8, 50, 100)
    if (!clear) p.d(frame, art.bg)
    p.clip('M-30 -40H130V50H100A50 50 0 0 1 0 50H-30Z')
    p.in(0, -4)
    art.draw(p, s)
    p.out()
    p.out()
  } else {
    p.clip(frame)
    if (!clear) p.r(-1, -1, 102, 102, 0, art.bg)
    // Without a face, a failure is a shake and sleep is the lights going down.
    const shake = !art.face && s.state === 'oops' ? sin(s.t * 40) * 4 * s.fresh : 0
    if (shake) p.in(shake, 0)
    art.draw(p, s)
    if (shake) p.out()
    if (!art.face && s.state === 'asleep') {
      p.in(0, 0)
      p.alpha(0.42 + 0.06 * sin(s.t * 1.5))
      p.r(-1, -1, 102, 102, 0, '#141824')
      p.out()
    }
    polish(p, frame, o.finish, s)
  }
  if (o.ring) {
    p.out()
    p.out()
  }
  p.out()
}

const pose = (): Pose => ({ lx: 0, ly: 0, h: 0, press: 0, a: 0, t: 0, blink: 0, level: 0, state: 'idle', fresh: 0, px: null, py: null, hv: 0, sv: 0, lv: 0, hV: 0, pressV: 0, lxV: 0, lyV: 0, u: 0 })
/** The still picture as SVG text. It needs no browser, so it can run on a server. */
export function personaSvg(o: PersonaLook, m = buildPersona(o), s = pose()) {
  const p = svgPen()
  paint(p, m, o, { ...s, still: true, state: o.status ?? 'idle', t: 0.4 })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${p.text}</svg>`
}
/** The same as an address for an `<img>`. */
export const personaUri = (svg: string) => `data:image/svg+xml,${svg.replace(/"/g, "'").replace(/[%#<>]/g, (c) => ({ '%': '%25', '#': '%23', '<': '%3C', '>': '%3E' })[c]!)}`

// ---- the loop
type Point = { x: number; y: number }
export type LiveOptions = {
  /** A new still picture to show: put it in the `<img>`. */
  onStill(src: string): void
  onMoveEnd?(move: string): void
  /** Somewhere to look instead of the pointer; null for straight ahead, undefined for the pointer. */
  lookAt?(): Point | null | undefined
}
type Item = {
  el: HTMLElement; o: PersonaLook; m: Built; live: LiveOptions; s: Pose; last: Pose
  box?: DOMRect; seen: boolean; since: number; nextBlink: number; blinkAt: number; off: number
  move: [name: string, at: number] | null; more: boolean; down: boolean; fresh: number
  cv: HTMLCanvasElement | null; pen: Pen | null
}
type Engine = { items: Set<Item>; wake(): void; look(el: Element): void; leave(el: Element): void; still: MediaQueryList; tidy(): void }
let engine: Engine | null = null
const pool: HTMLCanvasElement[] = []
const now = () => performance.now() / 1000

function start(): Engine {
  const items = new Set<Item>()
  const by = new WeakMap<Element, Item>()
  const P = { x: -1e4, y: -1e4, over: false, t: 0 }
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  let raf = 0, last = 0, stale = true, odd = 0, beat = 0
  const wake = () => {
    if (raf || still.matches || !items.size) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  const see = new IntersectionObserver((es) => {
    for (const e of es) { const i = by.get(e.target); if (i) i.seen = e.isIntersecting }
    stale = true
    wake()
  }, { rootMargin: '40px' })
  const onMove = (e: PointerEvent) => { P.x = e.clientX; P.y = e.clientY; P.over = true; P.t = performance.now(); wake() }
  const onLeave = () => { P.over = false; wake() }
  const onShift = () => { stale = true; wake() }
  addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  addEventListener('scroll', onShift, { passive: true, capture: true })
  addEventListener('resize', onShift, { passive: true })
  // One slow beat for the whole page, so that eyes can blink.
  beat = window.setInterval(wake, 300)

  function frame(at: number) {
    raf = 0
    const dt = min(0.033, (at - last) / 1000 || 0.016)
    last = at
    odd++
    if (stale) { for (const i of items) if (i.seen) i.box = i.el.getBoundingClientRect(); stale = false }
    let moving = false, n = 0
    for (const i of items) if (i.seen && i.box?.width) moving = step(i, at / 1000, dt, ++n) || moving
    if (moving || at - P.t < 1200) wake()
  }
  const spring = (s: Pose, k: 'lx' | 'ly' | 'h' | 'press', to: number, dt: number, st: number, da: number) => {
    const v = `${k}V` as const
    s[v] += (-st * (s[k] - to) - da * s[v]) * dt
    s[k] += s[v] * dt
  }
  function step(i: Item, t: number, dt: number, n: number): boolean {
    const { s, o, last: L } = i, b = i.box!, st = o.status ?? 'idle', art = i.m.art
    const inside = P.over && P.x >= b.left && P.x <= b.right && P.y >= b.top && P.y <= b.bottom
    const own = i.live.lookAt?.()
    const at = own === undefined ? (P.over && performance.now() - P.t < 4000 && o.gaze !== 0 ? P : null) : own
    let tx = 0, ty = 0
    if (at) {
      const dx = at.x - b.left - b.width / 2, dy = at.y - b.top - b.height / 2, d = hypot(dx, dy) || 1, k = min(1, d / (b.width * 0.55)) * (o.gaze ?? 1)
      tx = (dx / d) * k
      ty = (dy / d) * k
    }
    if (art.face && t > i.nextBlink) { i.blinkAt = t; i.nextBlink = t + 2.2 + Math.random() * 4.5 }
    const bl = (t - i.blinkAt) / 0.16
    s.blink = bl < 1 ? sin(max(0, bl) * PI) : 0
    if (i.move && t - i.move[1] >= art.moves![i.move[0]]) {
      const done = i.move[0]
      i.move = s.move = null
      i.more = true
      i.live.onMoveEnd?.(done)
    }
    const always = o.motion === 'always', hover = inside ? (o.hover ?? 1) : 0
    if (st === 'idle' && !i.move && !inside && !always && !i.more && !s.blink && s.h < 0.003 && abs(s.hV) < 0.01 && s.press < 0.003 && !i.down && abs(tx - s.lx) + abs(ty - s.ly) < 0.004 && abs(s.lxV) + abs(s.lyV) < 0.01) {
      if (i.cv) rest(i)
      return false
    }
    const B = 1.6 - (o.bounce ?? 0.5) * 1.2
    s.px = inside ? ((P.x - b.left) / b.width) * 100 : s.h > 0.02 ? s.px : null
    s.py = inside ? ((P.y - b.top) / b.height) * 100 : s.h > 0.02 ? s.py : null
    for (let k = 0, sub = ceil(dt / 0.012), q = dt / sub; k < sub; k++) {
      spring(s, 'lx', tx, q, 120, 15 * B)
      spring(s, 'ly', ty, q, 120, 15 * B)
      spring(s, 'h', hover, q, 190, 17 * B)
      spring(s, 'press', i.down ? 1 : 0, q, 420, 17 * B)
    }
    s.t = t + i.off
    s.state = st
    s.fresh = max(0, 1 - (t - i.since) / 0.7)
    s.level = o.level ?? (st === 'talking' ? syl(s.t) : 0)
    s.a += dt * (o.speed ?? 1) * ((always ? 0.45 : 0) + s.h * 1.7 + (st === 'thinking' ? 1.4 : st === 'talking' || st === 'happy' ? 0.9 : 0))
    s.hv = s.hV
    s.sv = s.pressV * 0.05
    s.lv = max(-1, min(1, s.lxV * 0.12))
    if (i.move) { s.move = i.move[0]; s.u = max(0, (t - i.move[1]) / art.moves![i.move[0]]) }
    i.more = art.step?.(s, dt) === true || !!i.move
    // How far did anything move since the last picture, in real pixels?
    const k = b.width / 100
    const px = i.fresh || i.more || (st !== 'idle' && st !== 'asleep') ? 9
      : k * (abs(s.lx - L.lx) * 7 + abs(s.ly - L.ly) * 6 + abs(s.h - L.h) * 14 + abs(s.press - L.press) * 14 + abs(s.blink - L.blink) * 8 + abs(s.a - L.a) * 20
        + (s.px !== null && L.px !== null ? hypot(s.px - L.px, s.py! - L.py!) * s.h * 0.5 : 0) + (s.h > 0.02 ? 0.12 : 0) + (st === 'asleep' ? 0.05 : 0))
    if (px < 0.34) return true
    if (b.width < 56 && !inside && (odd + n) % 2) return true // small ones take turns
    draw(i)
    return true
  }
  function draw(i: Item) {
    const w = round(i.box!.width * min(2, devicePixelRatio || 1))
    if (!i.cv) {
      i.cv = pool.pop() ?? Object.assign(document.createElement('canvas'), { ariaHidden: 'true' })
      i.cv.dataset.slot = 'persona-canvas'
      i.pen = canvasPen(i.cv.getContext('2d')!)
      i.el.append(i.cv)
      i.el.dataset.awake = ''
    }
    if (i.cv.width !== w) i.cv.width = i.cv.height = w
    const x = i.cv.getContext('2d')!
    x.setTransform(1, 0, 0, 1, 0, 0)
    x.clearRect(0, 0, w, w)
    x.setTransform(w / 100, 0, 0, w / 100, 0, 0)
    x.lineCap = x.lineJoin = 'round'
    paint(i.pen!, i.m, i.o, i.s)
    i.fresh = 0
    Object.assign(i.last, i.s)
  }
  // Back to a still picture, drawn from where the art has got to; the canvas goes once that shows.
  function rest(i: Item) {
    const { s, cv } = i
    s.lx = s.ly = s.h = s.press = s.lxV = s.lyV = s.hV = s.pressV = s.blink = 0
    s.px = s.py = null
    i.live.onStill(personaUri(personaSvg(i.o, i.m, s)))
    i.cv = i.pen = null
    const off = () => {
      if (!cv!.isConnected) return
      cv!.remove()
      if (!i.cv) delete i.el.dataset.awake
      if (pool.length < 40) pool.push(cv!)
    }
    // The framework puts the picture in the image a moment later; wait for it to be decoded too.
    requestAnimationFrame(() => { const img = i.el.querySelector('img'); if (img) img.decode().then(off, off); else off() })
  }
  return {
    items, wake, still,
    look(el) { for (const i of items) if (i.el === el) by.set(el, i); see.observe(el); stale = true; wake() },
    leave(el) { see.unobserve(el); by.delete(el) },
    tidy() {
      if (items.size) return
      cancelAnimationFrame(raf)
      clearInterval(beat)
      see.disconnect()
      removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      removeEventListener('scroll', onShift, { capture: true })
      removeEventListener('resize', onShift)
      engine = null
    },
  }
}

export type LivePersona = { set(next: Partial<PersonaLook>): void; play(move: string): boolean; nudge(): void; stop(): void }
/** Brings the avatar in `el` to life. Its still picture is an `<img>` inside, kept by the caller. */
export function livePersona(el: HTMLElement, look: PersonaLook, live: LiveOptions): LivePersona {
  const E = (engine ??= start())
  const i: Item = { el, o: look, m: buildPersona(look), live, s: pose(), last: { ...pose(), lx: 9 }, seen: false, since: 0, nextBlink: now() + Math.random() * 4, blinkAt: -1, off: h(look.name) * 50, move: null, more: false, down: false, fresh: 0, cv: null, pen: null }
  const down = () => { i.down = true; E.wake() }
  const up = () => { if (i.down) { i.down = false; E.wake() } }
  el.addEventListener('pointerdown', down)
  addEventListener('pointerup', up)
  addEventListener('pointercancel', up)
  E.items.add(i)
  E.look(el)
  return {
    set(next) {
      const keys = (Object.keys(next) as (keyof PersonaLook)[]).filter((k) => next[k] !== i.o[k])
      if (!keys.length) return
      if (keys.includes('status')) i.since = now()
      i.o = { ...i.o, ...next }
      const quiet = keys.every((k) => ['status', 'level', 'gaze', 'hover', 'speed', 'bounce', 'motion'].includes(k))
      if (!quiet) {
        const was = i.m.art
        i.m = buildPersona(i.o)
        // Clay turns into its new shape instead of being swapped for it.
        if (was.now && i.m.art.adopt && !E.still.matches && i.seen) { i.m.art.adopt(was.now as never); i.more = true }
        if (i.move && !i.m.art.moves?.[i.move[0]]) i.move = i.s.move = null
        i.off = h(i.o.name) * 50
      }
      if (!quiet || keys.includes('status')) i.live.onStill(personaUri(personaSvg(i.o, i.m, i.s)))
      i.fresh = 1
      E.wake()
    },
    play(move) {
      if (!i.m.art.moves?.[move] || E.still.matches) return false
      i.move = [move, now()]
      E.wake()
      return true
    },
    nudge() { i.fresh = 1; E.wake() },
    stop() {
      el.removeEventListener('pointerdown', down)
      removeEventListener('pointerup', up)
      removeEventListener('pointercancel', up)
      E.items.delete(i)
      E.leave(el)
      i.cv?.remove()
      delete el.dataset.awake
      E.tidy()
    },
  }
}
