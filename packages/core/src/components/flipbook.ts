// Flipbook: a magazine whose pages fold under the finger. The corner goes where it is pulled; the crease
// is the line halfway between it and where it lay, and what is past the crease is mirrored over it: the
// back of the page. Two pages side by side where there is room, one where there isn't.
import { bindDrag } from '@ui-sdk/core'
import { createVelocityTracker } from '@ui-sdk/core/gesture'
import { spring, clamp, type SpringRun } from '../physics'
import { store } from '../store'

export interface FlipPage { id: string; image?: string; alt?: string; eyebrow?: string; title?: string; text?: string; color?: string }
type Options = { pages: FlipPage[]; page?: number; ratio?: number; label?: string; onPageChange?: (e: { page: number; pages: number[] }) => void }
export type Point = { x: number; y: number }

/** The part of a shape on one side of a line: the side `n` points away from. */
function cut(shape: Point[], m: Point, n: Point): Point[] {
  const side = (p: Point) => (p.x - m.x) * n.x + (p.y - m.y) * n.y, out: Point[] = []
  shape.forEach((a, i) => {
    const b = shape[(i + 1) % shape.length], [p, q] = [side(a), side(b)]
    if (p <= 0) out.push(a)
    if ((p < 0 && q > 0) || (p > 0 && q < 0)) { const t = p / (p - q); out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }) }
  })
  return out
}
/**
 * Folds a page `w` by `h` whose spine is at x = 0, with its corner (`w`, 0 or `h`) pulled to `to`. Gives where
 * the corner can really go (paper doesn't stretch), the crease, and the parts that stay and that fold over.
 */
export function foldPage(w: number, h: number, bottom: boolean, to: Point) {
  const cy = bottom ? h : 0, corner = { x: w, y: cy }
  let p = to
  const within = (o: Point, r: number) => { const d = Math.hypot(p.x - o.x, p.y - o.y); if (d > r) p = { x: o.x + ((p.x - o.x) * r) / d, y: o.y + ((p.y - o.y) * r) / d } }
  within({ x: 0, y: cy }, w)
  within({ x: 0, y: h - cy }, Math.hypot(w, h))
  const d = Math.hypot(corner.x - p.x, corner.y - p.y), page = [{ x: 0, y: 0 }, { x: w, y: 0 }, { x: w, y: h }, { x: 0, y: h }]
  if (d < 0.5) return { corner: p, crease: corner, normal: { x: 1, y: 0 }, stays: page, folds: [] as Point[] }
  const m = { x: (p.x + corner.x) / 2, y: (p.y + corner.y) / 2 }, n = { x: (corner.x - p.x) / d, y: (corner.y - p.y) / d }
  return { corner: p, crease: m, normal: n, stays: cut(page, m, n), folds: cut(page, m, { x: -n.x, y: -n.y }) }
}
const poly = (list: Point[]) => (list.length > 2 ? `polygon(${list.map((p) => `${p.x.toFixed(2)}px ${p.y.toFixed(2)}px`).join(', ')})` : 'polygon(0 0)')

export function createFlipbook(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let stage: HTMLElement | null = null
  let sizes: ResizeObserver | undefined
  let stopDrag: (() => void) | undefined
  let run: SpringRun | undefined
  // Which opening is shown: spreads when there are two pages, else single pages.
  let at = 0
  let two = true
  let w = 0
  let h = 0
  let spine = 0
  let turn: { from: number; dir: 1 | -1; bottom: boolean; p: Point; peek?: boolean } | null = null
  const pages = () => opts.pages ?? []
  const last = () => (two ? Math.floor(pages().length / 2) : Math.max(0, pages().length - 1))
  const left = (s: number) => (two ? 2 * s - 1 : -1)
  const right = (s: number) => (two ? 2 * s : s)
  const real = (list: number[]) => list.filter((i) => i >= 0 && i < pages().length)
  const spread = (page: number) => clamp(two ? Math.floor((page + 1) / 2) : page, 0, last())
  const view = () => {
    const on = real([left(at), right(at)]), n = pages().length
    return { pages: pages(), label: opts.label ?? 'Flipbook', first: at <= 0, final: at >= last(), place: on.length ? `${on.map((i) => i + 1).join('–')} / ${n}` : '', said: on.length > 1 ? `Pages ${on[0] + 1} and ${on[1] + 1} of ${n}` : `Page ${(on[0] ?? 0) + 1} of ${n}` }
  }
  const s = store(view())
  const el = (i: number) => (i < 0 ? null : (stage?.querySelector<HTMLElement>(`[data-slot="flipbook-page"][data-index="${i}"]`) ?? null))
  const part = (name: string) => stage?.querySelector<HTMLElement>(`[data-slot="flipbook-${name}"]`) ?? null
  /** A closed book sits in the middle: its cover is half of an opening. */
  const shift = (k: number) => (!two ? 0 : k <= 0 ? -w / 2 : real([right(k)]).length ? 0 : w / 2)

  const draw = () => {
    if (!stage || !w) return
    const all = stage.querySelectorAll<HTMLElement>('[data-slot="flipbook-page"]')
    const shown = new Map<HTMLElement, { x: number; z: number; clip?: string; move?: string }>()
    const put = (i: number, x: number, z: number, more: { clip?: string; move?: string } = {}) => { const e = el(i); if (e) shown.set(e, { x, z, ...more }) }
    const [cast, gloss] = [part('cast'), part('gloss')]
    let slide = shift(at)
    if (!turn) {
      put(left(at), spine - w, 2)
      put(right(at), spine, 2)
      cast?.style.setProperty('visibility', 'hidden')
      gloss?.style.setProperty('visibility', 'hidden')
    } else {
      const { from, dir, bottom } = turn, f = foldPage(w, h, bottom, turn.p), to = from + dir
      const front = dir > 0 ? right(from) : left(from), back = dir > 0 ? left(to) : right(to), under = dir > 0 ? right(to) : left(to)
      const part1 = clamp((w - f.corner.x) / (2 * w), 0, 1)
      slide = shift(from) + (shift(to) - shift(from)) * part1
      put(dir > 0 ? left(from) : right(from), dir > 0 ? spine - w : spine, 1)
      put(under, dir > 0 ? spine : spine - w, 1)
      // The page's own left edge is the spine going forwards and the outer edge going back.
      const own = (p: Point): Point => ({ x: dir > 0 ? p.x : w - p.x, y: p.y }), other = (p: Point): Point => ({ x: dir > 0 ? w - p.x : p.x, y: p.y })
      put(front, dir > 0 ? spine : spine - w, 2, { clip: poly(f.stays.map(own)) })
      const over = (u: number, v: number) => { const x = dir > 0 ? w - u : u, k = 2 * ((x - f.crease.x) * f.normal.x + (v - f.crease.y) * f.normal.y); return { x: spine + dir * (x - k * f.normal.x), y: v - k * f.normal.y } }
      const o = over(0, 0), a = over(1, 0), b = over(0, 1)
      const move = `matrix(${(a.x - o.x).toFixed(5)}, ${(a.y - o.y).toFixed(5)}, ${(b.x - o.x).toFixed(5)}, ${(b.y - o.y).toFixed(5)}, ${o.x.toFixed(2)}, ${o.y.toFixed(2)})`
      const clip = poly(f.folds.map(other))
      put(back, 0, 4, { clip, move })
      // Two shades along the crease: what the flap throws on the page under it, and the bend of the flap.
      const strength = Math.sin(part1 * Math.PI) * 0.85 + 0.15, tilt = (n: Point) => Math.atan2(n.y, n.x)
      const lay = (e: HTMLElement | null, base: string, area: string, m: Point, n: Point, z: number) => {
        if (!e) return
        Object.assign(e.style, { visibility: f.folds.length > 2 ? 'visible' : 'hidden', transform: base, clipPath: area, zIndex: String(z) })
        const bar = e.firstElementChild as HTMLElement
        bar.style.transform = `translate(${m.x.toFixed(2)}px, ${m.y.toFixed(2)}px) rotate(${tilt(n).toFixed(4)}rad)`
        bar.style.opacity = strength.toFixed(3)
      }
      const flat = (n: Point): Point => ({ x: dir * n.x, y: n.y })
      lay(cast, `translate(${dir > 0 ? spine : spine - w}px, 0)`, poly(f.folds.map(own)), own(f.crease), flat(f.normal), 3)
      lay(gloss, move, clip, other(f.crease), { x: -dir * f.normal.x, y: f.normal.y }, 5)
      // One page at a time has no back of its own to show: plain paper.
      const paper = part('paper')
      if (paper) Object.assign(paper.style, el(back) && real([back]).length ? { visibility: 'hidden' } : { visibility: f.folds.length > 2 ? 'visible' : 'hidden', transform: move, clipPath: clip })
    }
    if (!turn) part('paper')?.style.setProperty('visibility', 'hidden')
    for (const e of all) {
      const on = shown.get(e)
      Object.assign(e.style, on ? { visibility: 'visible', zIndex: String(on.z), transform: on.move ?? `translateX(${on.x}px)`, clipPath: on.clip ?? '' } : { visibility: 'hidden', transform: '', clipPath: '', zIndex: '' })
      e.toggleAttribute('data-left', two && Number(e.dataset.index) % 2 === 1)
    }
    stage.style.setProperty('--shift', `${slide.toFixed(2)}px`)
  }
  const settle = (k: number, tell = true) => {
    turn = null
    const was = at
    at = clamp(k, 0, last())
    s.set(view())
    draw()
    if (tell && at !== was) { const on = real([left(at), right(at)]); opts.onPageChange?.({ page: on.at(-1) ?? 0, pages: on }) }
  }
  /** Carries the corner to one side or the other, up off the book on the way. */
  const travel = (over: boolean, speed = 0, lift = 0.16, then?: () => void) => {
    if (!turn) return
    const mine = turn, from = { ...mine.p }, cy = mine.bottom ? h : 0, to = { x: over ? -w : w, y: cy }
    const far = Math.max(1, Math.abs(to.x - from.x)), rise = (mine.bottom ? -1 : 1) * h * lift * Math.min(1, far / w)
    run?.stop()
    let r: SpringRun | undefined
    r = spring(0, 1, speed / far, (t) => {
      const k = clamp(t, 0, 1)
      mine.p = { x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k + Math.sin(k * Math.PI) * rise }
      if (turn === mine) draw()
      // There, to the eye: the rest of the spring's tail would only hold up the next turn.
      if (k > 0.5 && far * (1 - k) < 0.5) r?.stop()
    }, { response: 0.3 + 0.38 * Math.min(1, far / (2 * w)), damping: 1, el: root })
    run = r
    void r.done.then(() => { if (run !== r || turn !== mine) return; run = undefined; if (then) then(); else settle(over ? mine.from + mine.dir : mine.from) })
  }
  /** Finishes a turn that is still under way, so a new one can start. */
  const finish = (going: boolean) => { run?.stop(); run = undefined; if (turn) settle(going && !turn.peek ? turn.from + turn.dir : turn.from) }
  const begin = (dir: 1 | -1, bottom: boolean): boolean => {
    if (dir > 0 ? at >= last() : at <= 0) return false
    // With one page, going back unfolds the page before.
    turn = !two && dir < 0 ? { from: at - 1, dir: 1, bottom, p: { x: -w, y: bottom ? h : 0 } } : { from: at, dir, bottom, p: { x: w, y: bottom ? h : 0 } }
    draw()
    return true
  }
  const go = (dir: 1 | -1) => {
    finish(true)
    if (!w) { settle(at + dir); return }
    if (!begin(dir, true)) return
    travel(two || dir > 0, 0, 0.16, !two && dir < 0 ? () => settle(turn!.from) : undefined)
  }
  // Where a pointer is on the book: which side, and how far out from the spine.
  const spot = (e: { clientX: number; clientY: number }) => { const r = stage!.getBoundingClientRect(), x = e.clientX - r.left - spine - shift(at); return { x, y: e.clientY - r.top } }
  const onDown = (e: PointerEvent) => {
    if (e.button || !stage || (e.target as Element).closest('button, a, input')) return
    const p = spot(e)
    if (p.y < 0 || p.y > h || (two ? Math.abs(p.x) > w : p.x < 0 || p.x > w)) return
    const v = createVelocityTracker(), bottom = p.y > h / 2
    let dir: 1 | -1 = two ? (p.x > 0 ? 1 : -1) : p.x > w * 0.25 ? 1 : -1
    let began = false, reach = 1
    const back = () => !two && dir < 0
    stopDrag = bindDrag(root!, e, {
      threshold: 5,
      onStart: () => {
        const peek = turn?.peek && turn.dir === dir && turn.bottom === bottom ? turn : null
        if (!peek) finish(true)
        else { run?.stop(); run = undefined; peek.peek = false }
        // A full pull across the book is a full turn, wherever on the page it began.
        reach = (2 * w) / Math.max(w * 0.6, (two ? Math.abs(p.x) : back() ? w : p.x) + w)
        began = peek ? true : begin(dir, bottom)
      },
      onMove: (m) => {
        v.add(m.event.timeStamp, m.x)
        if (!began || !turn) return
        const dx = (m.x - e.clientX) * (two ? dir : 1), y = clamp((bottom ? h : 0) + (m.y - e.clientY), -h * 0.4, h * 1.4)
        turn.p = { x: clamp((back() ? -w : w) + dx * reach, -w, w), y }
        draw()
      },
      onEnd: (end, canceled) => {
        if (!began || !turn) return
        const speed = v.velocity(end.timeStamp) * (two ? dir : 1), over = !canceled && (speed < -0.35 ? true : speed > 0.35 ? false : turn.p.x < 0)
        travel(over, Math.abs(speed), 0.02, back() && !over ? () => settle(turn!.from) : undefined)
      },
    })
    // A press that isn't a pull turns the page.
    const up = (u: PointerEvent) => { if (!began && Math.hypot(u.clientX - e.clientX, u.clientY - e.clientY) < 5) go(dir) }
    window.addEventListener('pointerup', up, { once: true })
  }
  // Near a corner, the page lifts to say it can be turned.
  const onHover = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.buttons || !stage || (turn && !turn.peek) || !w) return
    const p = spot(e), out = w - Math.abs(p.x), near = out > -4 && out < w * 0.22 && Math.min(p.y, h - p.y) > -4 && Math.min(p.y, h - p.y) < h * 0.18 && (two || p.x > 0)
    const dir: 1 | -1 = p.x > 0 ? 1 : -1, bottom = p.y > h / 2
    if (near && !turn && begin(dir, bottom)) {
      turn!.peek = true
      const mine = turn!, r = spring(0, 1, 0, (t) => { mine.p = { x: w - t * w * 0.14, y: (bottom ? h : 0) + (bottom ? -1 : 1) * t * w * 0.09 }; if (turn === mine) draw() }, { response: 0.4, damping: 0.8, el: root })
      run = r
    } else if (!near && turn?.peek) travel(false, 0, 0)
  }
  const onLeave = () => { if (turn?.peek) travel(false, 0, 0) }
  const onKey = (e: KeyboardEvent) => {
    if ((e.target as Element).closest('input, textarea')) return
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1) }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1) }
    else if (e.key === 'Home') { e.preventDefault(); finish(true); settle(0) }
    else if (e.key === 'End') { e.preventDefault(); finish(true); settle(last()) }
  }
  const fit = () => {
    if (!root || !stage) return
    const room = root.clientWidth, ratio = opts.ratio ?? 0.75, tallest = parseFloat(getComputedStyle(root).getPropertyValue('--flipbook-height')) || 460
    const page = real([left(at), right(at)]).at(-1) ?? 0, was = two
    two = room >= 560
    w = Math.floor(Math.min(two ? room / 2 : room, tallest * ratio))
    h = Math.round(w / ratio)
    spine = Math.round(two ? room / 2 : (room - w) / 2)
    root.style.setProperty('--w', `${w}px`)
    root.style.setProperty('--h', `${h}px`)
    if (was !== two) { finish(false); at = spread(page); s.set(view()) }
    draw()
  }
  return {
    ...s,
    next() { go(1) },
    previous() { go(-1) },
    /** Opens at a page: pass its number, from 0. */
    open(page: number) { finish(true); settle(spread(page)) },
    mount(node?: HTMLElement) {
      root = node
      stage = node?.querySelector('[data-slot="flipbook-stage"]') ?? null
      if (!root || !stage) return
      two = root.clientWidth >= 560
      at = spread(opts.page ?? 0)
      s.set(view())
      fit()
      root.setAttribute('data-laid', '')
      sizes = new ResizeObserver(fit)
      sizes.observe(root)
      stage.addEventListener('pointerdown', onDown)
      stage.addEventListener('pointermove', onHover)
      stage.addEventListener('pointerleave', onLeave)
      root.addEventListener('keydown', onKey)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onPageChange: next.onPageChange ?? opts.onPageChange } },
    setPages(next: FlipPage[]) { if (next === opts.pages) return; opts = { ...opts, pages: next }; at = root ? spread(opts.page ?? 0) : at; s.set(view()); requestAnimationFrame(draw) },
    setPage(page?: number) { if (page === undefined || page === opts.page) return; opts = { ...opts, page }; if (root && !real([left(at), right(at)]).includes(page)) { finish(true); const to = spread(page); if (Math.abs(to - at) === 1) go(to > at ? 1 : -1); else settle(to, false) } },
    setRatio(ratio?: number) { opts = { ...opts, ratio }; fit() },
    setLabel(label?: string) { opts = { ...opts, label }; s.set(view()) },
    destroy() {
      run?.stop()
      stopDrag?.()
      sizes?.disconnect()
      stage?.removeEventListener('pointerdown', onDown)
      stage?.removeEventListener('pointermove', onHover)
      stage?.removeEventListener('pointerleave', onLeave)
      root?.removeEventListener('keydown', onKey)
      root = undefined
      stage = null
    },
  }
}
