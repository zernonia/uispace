// Falling tags: pills that drop into a box, knock into each other and come to rest in a heap. Pick one up
// and throw it. The physics is small and its own: every pill is a capsule (a line with a thickness), which
// is what a pill looks like and is quick to test against another. Once nothing moves, nothing runs.
import { store } from '../store'
import { clamp } from '../physics'

export interface FallingTag { id: string; label: string; icon?: string; image?: string; color?: string }
type Options = { items: FallingTag[]; gravity?: number; bounce?: number; label?: string; onSelect?: (e: { item: FallingTag }) => void }
type Body = { id: string; el: HTMLElement; x: number; y: number; a: number; vx: number; vy: number; va: number; half: number; r: number; im: number; ii: number; px: number; py: number; pa: number }
type Hit = { a: Body; b?: Body; x: number; y: number; nx: number; ny: number; deep: number; jn: number; jt: number; v0: number }

export function createFallingTags(options: Options) {
  let opts = options
  let box: HTMLElement | undefined
  let bodies: Body[] = []
  let w = 0
  let h = 0
  let frame = 0
  let still = 0
  let begun = false
  let seed = 11
  let hold: { b: Body; lx: number; ly: number; x: number; y: number; moved: boolean; sx: number; sy: number } | null = null
  let sizes: ResizeObserver | undefined
  let nodes: MutationObserver | undefined
  let sight: IntersectionObserver | undefined
  const s = store({ items: options.items ?? [], label: options.label ?? 'Tags' })
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const ends = (b: Body) => { const c = Math.cos(b.a) * b.half, n = Math.sin(b.a) * b.half; return [{ x: b.x - c, y: b.y - n }, { x: b.x + c, y: b.y + n }] }
  const nearest = (p: { x: number; y: number }, b: Body) => { const c = Math.cos(b.a), n = Math.sin(b.a), t = clamp((p.x - b.x) * c + (p.y - b.y) * n, -b.half, b.half); return { x: b.x + c * t, y: b.y + n * t } }

  const collide = (): Hit[] => {
    const hits: Hit[] = []
    const add = (a: Body, b: Body | undefined, x: number, y: number, nx: number, ny: number, deep: number) => hits.push({ a, b, x, y, nx, ny, deep, jn: 0, jt: 0, v0: 0 })
    bodies.forEach((a, i) => {
      for (const e of ends(a)) {
        if (e.y + a.r > h) add(a, undefined, e.x, h, 0, -1, e.y + a.r - h)
        if (e.x - a.r < 0) add(a, undefined, 0, e.y, 1, 0, a.r - e.x)
        if (e.x + a.r > w) add(a, undefined, w, e.y, -1, 0, e.x + a.r - w)
      }
      for (let j = i + 1; j < bodies.length; j++) {
        const b = bodies[j], far = a.half + a.r + b.half + b.r
        if (Math.abs(a.x - b.x) > far || Math.abs(a.y - b.y) > far) continue
        // Lines that cross are apart by nothing: the ends can't say which way is out, so the middles do.
        const [a1, a2] = ends(a), [b1, b2] = ends(b), side = (o: typeof a1, p: typeof a1, q: typeof a1) => (p.x - o.x) * (q.y - o.y) - (p.y - o.y) * (q.x - o.x)
        if (side(a1, a2, b1) * side(a1, a2, b2) < 0 && side(b1, b2, a1) * side(b1, b2, a2) < 0) {
          // Out along whichever line needs the shorter way, away from the other's middle.
          const n = { x: -Math.sin(b.a), y: Math.cos(b.a) }, s = Math.sign((a.x - b.x) * n.x + (a.y - b.y) * n.y) || -1, low = Math.min(...[a1, a2].map((e) => ((e.x - b.x) * n.x + (e.y - b.y) * n.y) * s))
          const e = [a1, a2].find((q) => Math.abs(((q.x - b.x) * n.x + (q.y - b.y) * n.y) * s - low) < 0.01) ?? a1
          add(a, b, e.x, e.y, n.x * s, n.y * s, a.r + b.r - low)
          continue
        }
        const test = (p: { x: number; y: number }, q: { x: number; y: number }, flip: number) => {
          let dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy)
          const deep = a.r + b.r - d
          if (deep <= 0) return
          if (d < 0.01) { dx = (a.x - b.x) * flip || 0.01; dy = (a.y - b.y) * flip || -1; d = Math.hypot(dx, dy) }
          add(a, b, (p.x + q.x) / 2, (p.y + q.y) / 2, (dx / d) * flip, (dy / d) * flip, deep)
        }
        for (const e of ends(a)) test(e, nearest(e, b), 1)
        for (const e of ends(b)) test(e, nearest(e, a), -1)
      }
    })
    return hits
  }
  const push = (b: Body, x: number, y: number, jx: number, jy: number) => { b.vx += jx * b.im; b.vy += jy * b.im; b.va += ((x - b.x) * jy - (y - b.y) * jx) * b.ii }
  const speed = (k: Hit) => {
    const v = (b: Body) => ({ x: b.vx - b.va * (k.y - b.y), y: b.vy + b.va * (k.x - b.x) }), p = v(k.a), q = k.b ? v(k.b) : { x: 0, y: 0 }
    return { x: p.x - q.x, y: p.y - q.y }
  }
  const heft = (k: Hit, nx: number, ny: number) => { const one = (b: Body) => { const c = (k.x - b.x) * ny - (k.y - b.y) * nx; return b.im + c * c * b.ii }; return 1 / (one(k.a) + (k.b ? one(k.b) : 0)) }
  const step = (dt: number) => {
    const g = 2200 * (opts.gravity ?? 1), keep = opts.bounce ?? 0.32
    for (const b of bodies) { b.vy += g * dt; b.vx *= 1 - 0.25 * dt; b.va *= 1 - 1.4 * dt }
    if (hold) {
      const { b, lx, ly } = hold, c = Math.cos(b.a), n = Math.sin(b.a), px = b.x + lx * c - ly * n, py = b.y + lx * n + ly * c
      const vx = b.vx - b.va * (py - b.y), vy = b.vy + b.va * (px - b.x), k = 0.55 / (b.im + ((px - b.x) ** 2 + (py - b.y) ** 2) * b.ii * 0.5)
      push(b, px, py, ((hold.x - px) * 16 - vx) * k, ((hold.y - py) * 16 - vy) * k)
      b.va *= 1 - 5 * dt
    }
    const hits = collide()
    for (const k of hits) { const v = speed(k), into = v.x * k.nx + v.y * k.ny; k.v0 = into < -90 ? -into * keep : 0 }
    for (let i = 0; i < 12; i++) for (const k of hits) {
      const v = speed(k), into = v.x * k.nx + v.y * k.ny, m = heft(k, k.nx, k.ny)
      const jn = Math.max(0, k.jn + (k.v0 - into) * m), d = jn - k.jn
      k.jn = jn
      push(k.a, k.x, k.y, d * k.nx, d * k.ny)
      if (k.b) push(k.b, k.x, k.y, -d * k.nx, -d * k.ny)
      const [tx, ty] = [-k.ny, k.nx], u = speed(k), slip = u.x * tx + u.y * ty, jt = clamp(k.jt - slip * heft(k, tx, ty), -0.42 * k.jn, 0.42 * k.jn), f = jt - k.jt
      k.jt = jt
      push(k.a, k.x, k.y, f * tx, f * ty)
      if (k.b) push(k.b, k.x, k.y, -f * tx, -f * ty)
    }
    for (const b of bodies) {
      const v = Math.hypot(b.vx, b.vy)
      if (v > 2600) { b.vx *= 2600 / v; b.vy *= 2600 / v }
      // Nearly at rest in a heap, a little rubbing brings it all the way, so it can stop.
      if (v < 40 && Math.abs(b.va) < 0.6 && hits.some((k) => k.a === b || k.b === b)) { b.vx *= 0.94; b.vy *= 0.94; b.va *= 0.92 }
      b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt
    }
    // What still overlaps is eased apart, without adding speed.
    for (let i = 0; i < 2; i++) for (const k of i ? collide() : hits) {
      const fix = Math.min(6, Math.max(0, k.deep - 0.4) * 0.3)
      if (!fix) continue
      const m = k.a.im + (k.b?.im ?? 0)
      k.a.x += k.nx * fix * (k.a.im / m); k.a.y += k.ny * fix * (k.a.im / m)
      if (k.b) { k.b.x -= k.nx * fix * (k.b.im / m); k.b.y -= k.ny * fix * (k.b.im / m) }
    }
  }
  const paint = () => { for (const b of bodies) b.el.style.transform = `translate(${(b.x - b.half - b.r).toFixed(2)}px, ${(b.y - b.r).toFixed(2)}px) rotate(${b.a.toFixed(4)}rad)` }
  const tick = () => {
    for (let i = 0; i < 4; i++) step(1 / 240)
    paint()
    // At rest is judged by how far they have really gone in half a second, not by speed: deep in a heap
    // there is always a little push and pull. The longer it has been, the less it takes to call it done.
    if (++still % 30 === 0) {
      const far = bodies.reduce((m, b) => Math.max(m, Math.hypot(b.x - b.px, b.y - b.py) + Math.abs(b.a - b.pa) * b.half), 0)
      for (const b of bodies) { b.px = b.x; b.py = b.y; b.pa = b.a }
      if (!hold && still > 30 && far < (still > 180 ? 9 : 2)) { frame = 0; for (const b of bodies) b.vx = b.vy = b.va = 0; box?.setAttribute('data-still', ''); return }
    }
    frame = requestAnimationFrame(tick)
  }
  const quiet = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const wake = () => {
    if (!begun || !box) return
    still = 0
    // Asked for less motion: the heap is worked out at once and simply there.
    if (quiet() && !hold) { for (let i = 0; i < 1800; i++) step(1 / 240); for (const b of bodies) b.vx = b.vy = b.va = 0; paint(); box.setAttribute('data-still', ''); return }
    box.removeAttribute('data-still')
    if (!frame) frame = requestAnimationFrame(tick)
  }
  const measure = () => { w = box!.clientWidth; h = box!.clientHeight }
  /** Bodies for the tags in the page: those already there stay where they are, new ones come from above. */
  const gather = () => {
    if (!box) return
    measure()
    const was = new Map(bodies.map((b) => [b.el, b])), els = [...box.querySelectorAll<HTMLElement>('[data-slot="falling-tags-tag"]')]
    let late = 0
    const next = els.map((el) => {
      const old = was.get(el)
      if (old && old.id === el.dataset.id) return old
      const r = el.offsetHeight / 2, half = Math.max(0, el.offsetWidth / 2 - r), m = (4 * half * r + Math.PI * r * r) / 1000, reach = half + r
      return { id: el.dataset.id!, el, x: reach + rand() * Math.max(0, w - 2 * reach), y: -r - 30 - late++ * r * 1.5, a: (rand() - 0.5) * 1.3, vx: (rand() - 0.5) * 160, vy: 0, va: (rand() - 0.5) * 3, half, r, im: 1 / m, ii: 1 / ((m * ((2 * half + 2 * r) ** 2 + (2 * r) ** 2)) / 12), px: 0, py: 0, pa: 0 }
    })
    const changed = next.length !== bodies.length || next.some((b, i) => b !== bodies[i])
    bodies = next
    if (changed) { paint(); wake() }
  }
  const at = (e: PointerEvent) => { const r = box!.getBoundingClientRect(); return { x: e.clientX - r.left - box!.clientLeft, y: e.clientY - r.top - box!.clientTop } }
  const onDown = (e: PointerEvent) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-slot="falling-tags-tag"]'), b = bodies.find((x) => x.el === el)
    if (e.button || !b || !begun) return
    const p = at(e), dx = p.x - b.x, dy = p.y - b.y, c = Math.cos(b.a), n = Math.sin(b.a)
    hold = { b, lx: dx * c + dy * n, ly: -dx * n + dy * c, ...p, moved: false, sx: p.x, sy: p.y }
    el!.setPointerCapture(e.pointerId)
    el!.setAttribute('data-held', '')
    wake()
  }
  const onMove = (e: PointerEvent) => { if (!hold) return; const p = at(e); hold.x = clamp(p.x, 0, w); hold.y = clamp(p.y, -40, h); if (Math.hypot(p.x - hold.sx, p.y - hold.sy) > 5) hold.moved = true }
  const onUp = () => {
    if (!hold) return
    const { b, moved } = hold
    b.el.removeAttribute('data-held')
    hold = null
    wake()
    if (!moved) return
    // Letting go of a thrown tag isn't choosing it.
    const stop = (c: Event) => { c.stopPropagation(); c.preventDefault() }
    box?.addEventListener('click', stop, { capture: true, once: true })
    setTimeout(() => box?.removeEventListener('click', stop, { capture: true }), 60)
  }
  return {
    ...s,
    pick(id: string) { const item = s.getState().items.find((x) => x.id === id); if (item) opts.onSelect?.({ item }) },
    /** Throws the whole heap up in the air. */
    shake() { for (const b of bodies) { b.vy = -700 - rand() * 700; b.vx = (rand() - 0.5) * 900; b.va = (rand() - 0.5) * 14 } wake() },
    mount(node?: HTMLElement) {
      box = node
      if (!box) return
      box.setAttribute('data-live', '')
      gather()
      sizes = new ResizeObserver(() => { const was = w; measure(); if (Math.abs(was - w) > 1) { for (const b of bodies) b.x = clamp(b.x, b.r, Math.max(b.r, w - b.r)); wake() } })
      sizes.observe(box)
      nodes = new MutationObserver(gather)
      nodes.observe(box, { childList: true, subtree: true })
      // They wait above until the box is seen: a heap that fell while nobody looked is a waste.
      sight = new IntersectionObserver((seen) => { if (!seen.at(-1)?.isIntersecting) return; sight?.disconnect(); begun = true; wake() }, { threshold: 0.25 })
      sight.observe(box)
      box.addEventListener('pointerdown', onDown)
      box.addEventListener('pointermove', onMove)
      box.addEventListener('pointerup', onUp)
      box.addEventListener('pointercancel', onUp)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onSelect: next.onSelect ?? opts.onSelect } },
    setItems(items: FallingTag[]) { if (items !== s.getState().items) s.set({ items: items ?? [] }) },
    setGravity(gravity?: number) { opts = { ...opts, gravity }; wake() },
    setBounce(bounce?: number) { opts = { ...opts, bounce } },
    setLabel(label?: string) { s.set({ label: label ?? 'Tags' }) },
    destroy() {
      cancelAnimationFrame(frame)
      frame = 0
      sizes?.disconnect(); nodes?.disconnect(); sight?.disconnect()
      box?.removeEventListener('pointerdown', onDown)
      box?.removeEventListener('pointermove', onMove)
      box?.removeEventListener('pointerup', onUp)
      box?.removeEventListener('pointercancel', onUp)
      box = undefined
      bodies = []
    },
  }
}
