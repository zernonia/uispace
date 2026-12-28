// Photo sphere: photographs all round a globe. Spin it with a flick; press one and it comes to the front.
// It turns slowly by itself while it is on screen and nobody is pointing at it.
import { bindDrag } from '@ui-sdk/core'
import { createVelocityTracker, projectDistance } from '@ui-sdk/core/gesture'
import { spring, clamp, type SpringRun } from '../physics'
import { store } from '../store'

export interface SpherePhoto { id: string; image: string; label: string }
type Options = { items: SpherePhoto[]; spin?: number; label?: string; onSelect?: (e: { item: SpherePhoto }) => void }
const RAD = Math.PI / 180

/** Places all round a globe, in rows, as evenly as rows allow: each with its angles in degrees. */
export function sphereSpots(across = 12): { lon: number; lat: number }[] {
  const out: { lon: number; lat: number }[] = [], gap = 360 / across
  for (let row = -2; row <= 2; row++) {
    const lat = row * gap * 0.92, n = Math.max(3, Math.round(across * Math.cos(lat * RAD)))
    for (let i = 0; i < n; i++) out.push({ lon: ((i + (row & 1) / 2) * 360) / n, lat })
  }
  return out
}

export function createPhotoSphere(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let ball: HTMLElement | null = null
  let turn = -18
  let tilt = -8
  let picked = ''
  let frame = 0
  let last = 0
  let seen = false
  let over = false
  let runs: SpringRun[] = []
  let stopDrag: (() => void) | undefined
  let sizes: ResizeObserver | undefined
  let sight: IntersectionObserver | undefined
  let tiles: { el: HTMLElement; lon: number; lat: number }[] = []
  const spots = sphereSpots()
  const build = () => {
    const items = opts.items ?? [], n = items.length
    let row = NaN, r = -1
    const order = spots.map((p, i) => {
      if (p.lat !== row) { row = p.lat; r++ }
      // Each row starts further along the list, so the same photo is never above itself.
      const item = n ? items[(i + r * Math.max(1, Math.floor(n / 3))) % n] : undefined
      return { p, i, item }
    }).filter((x): x is { p: { lon: number; lat: number }; i: number; item: SpherePhoto } => !!x.item)
    // The one people tab to is the copy nearest the middle.
    const main = new Map<string, number>()
    for (const o of order) { const was = main.get(o.item.id); if (was === undefined || Math.abs(o.p.lat) < Math.abs(spots[was].lat)) main.set(o.item.id, o.i) }
    return {
      label: opts.label ?? 'Photographs on a globe', picked: items.find((x) => x.id === picked)?.label ?? '',
      tiles: order.map((o) => { const real = main.get(o.item.id) === o.i; return { key: `t${o.i}`, id: o.item.id, image: o.item.image, label: o.item.label, lon: `${o.p.lon.toFixed(2)}deg`, lat: `${o.p.lat.toFixed(2)}deg`, real, at: o.i, on: real && o.item.id === picked } }),
    }
  }
  const s = store(build())
  const paint = () => {
    if (!ball) return
    ball.style.transform = `rotateX(${(-tilt).toFixed(3)}deg) rotateY(${turn.toFixed(3)}deg)`
    // How far round each one is, so those at the back can be dimmer.
    for (const t of tiles) {
      const lon = (t.lon + turn) * RAD, lat = t.lat * RAD, k = tilt * RAD
      const z = Math.cos(lat) * Math.cos(lon) * Math.cos(k) + Math.sin(lat) * Math.sin(k), front = z > 0.02
      const lit = front ? Math.min(1, 0.55 + z * 0.6) : 0.16
      t.el.style.opacity = lit.toFixed(2)
      t.el.style.pointerEvents = front ? '' : 'none'
    }
  }
  const halt = () => { runs.forEach((r) => r.stop()); runs = [] }
  const glide = (toTurn: number, toTilt: number, vt = 0, vl = 0, response = 0.8) => {
    halt()
    const a = spring(turn, toTurn, vt, (v) => { turn = v; paint() }, { response, damping: 1, el: root }), b = spring(tilt, toTilt, vl, (v) => { tilt = v; paint() }, { response, damping: 1, el: root })
    runs = [a, b]
    void Promise.all([a.done, b.done]).then(() => { if (runs[0] === a) { runs = []; idle() } })
  }
  const pace = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : (opts.spin ?? 6))
  const idle = () => {
    if (frame || !seen || over || runs.length || picked || !pace()) return
    last = 0
    const tick = (now: number) => {
      frame = 0
      if (!seen || over || runs.length || picked || !root) return
      if (last) { turn += (pace() * Math.min(50, now - last)) / 1000; tilt += (-8 - tilt) * 0.01; paint() }
      last = now
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }
  /** Turns the globe the short way until a spot faces us. */
  const face = (at: number) => {
    const p = spots[at]
    if (!p) return
    const by = ((((-p.lon - turn) % 360) + 540) % 360) - 180
    glide(turn + by, p.lat)
  }
  const onDown = (e: PointerEvent) => {
    if (e.button || !root) return
    halt()
    const [vx, vy] = [createVelocityTracker(), createVelocityTracker()], from = { turn, tilt }, deg = 57 / (root.clientWidth * 0.36)
    let moved = false
    stopDrag = bindDrag(root, e, {
      threshold: 4,
      onStart: () => { moved = true; root?.setAttribute('data-dragging', ''); if (picked) { picked = ''; s.set(build()) } },
      onMove: (m) => { vx.add(m.event.timeStamp, m.x); vy.add(m.event.timeStamp, m.y); turn = from.turn + (m.x - e.clientX) * deg; tilt = clamp(from.tilt + (m.y - e.clientY) * deg, -58, 58); paint() },
      onEnd: (end) => {
        root?.removeAttribute('data-dragging')
        if (!moved) return
        const v = { x: vx.velocity(end.timeStamp) * deg, y: vy.velocity(end.timeStamp) * deg }
        glide(turn + projectDistance(v.x, 0.997), clamp(tilt + projectDistance(v.y, 0.995), -50, 50), v.x, v.y, 1.3)
        const stop = (c: Event) => { c.stopPropagation(); c.preventDefault() }
        root?.addEventListener('click', stop, { capture: true, once: true })
        setTimeout(() => root?.removeEventListener('click', stop, { capture: true }), 60)
      },
    })
  }
  const onOver = () => { over = true }
  const onOut = () => { over = root?.contains(document.activeElement) ?? false; idle() }
  const onFocus = (e: FocusEvent) => { const el = e.target as HTMLElement; if (el.dataset.at && el.matches(':focus-visible')) { over = true; face(Number(el.dataset.at)) } }
  const onBlur = (e: FocusEvent) => { if (!root?.contains(e.relatedTarget as Node)) { over = root?.matches(':hover') ?? false; idle() } }
  const onKey = (e: KeyboardEvent) => {
    const by = ({ ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 22], ArrowDown: [0, -22] } as Record<string, number[]>)[e.key]
    if (e.key === 'Escape' && picked) { api.clear(); return }
    if (!by) return
    e.preventDefault()
    glide(turn + by[0], clamp(tilt + by[1], -50, 50), 0, 0, 0.5)
  }
  const collect = () => { tiles = [...(ball?.querySelectorAll<HTMLElement>('[data-slot="photo-sphere-tile"]') ?? [])].map((el) => ({ el, ...spots[Number(el.dataset.at)] })); paint() }
  let nodes: MutationObserver | undefined
  const api = {
    ...s,
    /** Brings a photo to the front: pass its id, and which copy of it if you know. */
    pick(id: string, at?: number) {
      const item = (opts.items ?? []).find((x) => x.id === id), tile = s.getState().tiles.find((t) => t.id === id && (at === undefined ? t.real : t.at === at))
      if (!item || !tile) return
      picked = id
      const next = build()
      s.set({ ...next, tiles: next.tiles.map((t) => ({ ...t, on: t.at === tile.at })) })
      face(tile.at)
      opts.onSelect?.({ item })
    },
    /** Puts the photo back among the others, and lets it turn again. */
    clear() { picked = ''; s.set(build()); idle() },
    mount(node?: HTMLElement) {
      root = node
      ball = node?.querySelector('[data-slot="photo-sphere-ball"]') ?? null
      if (!root || !ball) return
      const fit = () => root?.style.setProperty('--r', `${Math.round(Math.min(root.clientWidth, root.clientHeight * 1.05) * 0.42)}px`)
      fit()
      collect()
      sizes = new ResizeObserver(fit)
      sizes.observe(root)
      nodes = new MutationObserver(collect)
      nodes.observe(ball, { childList: true, subtree: true })
      sight = new IntersectionObserver((list) => { seen = !!list.at(-1)?.isIntersecting; idle() })
      sight.observe(root)
      root.addEventListener('pointerdown', onDown)
      root.addEventListener('pointerenter', onOver)
      root.addEventListener('pointerleave', onOut)
      root.addEventListener('focusin', onFocus)
      root.addEventListener('focusout', onBlur)
      root.addEventListener('keydown', onKey)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onSelect: next.onSelect ?? opts.onSelect } },
    setItems(items: SpherePhoto[]) { if (items === opts.items) return; opts = { ...opts, items }; picked = ''; s.set(build()) },
    setSpin(spin?: number) { opts = { ...opts, spin }; if (root) idle() },
    setLabel(label?: string) { opts = { ...opts, label }; s.set(build()) },
    destroy() {
      cancelAnimationFrame(frame)
      frame = 0
      halt()
      stopDrag?.()
      sizes?.disconnect(); sight?.disconnect(); nodes?.disconnect()
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('pointerenter', onOver)
      root?.removeEventListener('pointerleave', onOut)
      root?.removeEventListener('focusin', onFocus)
      root?.removeEventListener('focusout', onBlur)
      root?.removeEventListener('keydown', onKey)
      root = undefined
      ball = null
      seen = false
    },
  }
  return api
}
