// Photo pile: prints thrown on a table. Pick one up and it comes to the top; let go with speed and
// it slides, turns and stops at the edge. Tidy lays them out in rows, scatter throws them again.
import { bindDrag } from '@ui-sdk/core'
import { createVelocityTracker, projectDistance } from '@ui-sdk/core/gesture'
import { store } from '../store'
import { spring, clamp, type SpringRun } from '../physics'

export interface PilePhoto { id: string; image: string; caption?: string; alt?: string }
type Options = { photos: PilePhoto[]; label?: string; onPick?: (e: { id: string }) => void }
type Spot = { x: number; y: number; r: number; z: number; lift: number }

export function createPhotoPile(options: Options) {
  let opts = options
  let photos = options.photos ?? []
  let root: HTMLElement | undefined
  let top = 1
  let seed = 7
  let watch: MutationObserver | undefined
  let sizes: ResizeObserver | undefined
  let stopDrag: (() => void) | undefined
  const spots = new Map<string, Spot>()
  const runs = new Map<string, SpringRun[]>()
  const s = store({ photos: [] as { id: string; image: string; caption: string; alt: string; label: string; i: number }[], tidy: false, label: options.label ?? 'Photos' })
  const draw = () => s.set({ photos: photos.map((p, i) => ({ id: p.id, image: p.image, caption: p.caption ?? '', alt: p.alt ?? p.caption ?? '', label: `${p.caption ?? p.alt ?? 'Photo'}. Arrow keys move it.`, i })) })
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const prints = () => [...(root?.querySelectorAll<HTMLElement>('[data-slot="photo-pile-print"]') ?? [])]
  const el = (id: string) => prints().find((p) => p.dataset.id === id)
  const paint = (id: string) => {
    const e = el(id)
    const p = spots.get(id)
    if (!e || !p) return
    e.style.transform = `translate(-50%, -50%) translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) rotate(${p.r.toFixed(2)}deg) scale(${(1 + p.lift * 0.05).toFixed(3)})`
    e.style.zIndex = String(p.z)
    e.style.setProperty('--lift', p.lift.toFixed(3))
  }
  const halt = (id: string) => { runs.get(id)?.forEach((r) => r.stop()); runs.delete(id) }
  const to = (id: string, next: Partial<Spot>, v: { x?: number; y?: number } = {}, feel = { response: 0.5, damping: 0.78 }) => {
    const p = spots.get(id)
    if (!p) return
    const list: SpringRun[] = runs.get(id) ?? []
    for (const k of ['x', 'y', 'r', 'lift'] as const) {
      const want = next[k]
      if (want === undefined || Math.abs(want - p[k]) < 0.01) continue
      list.push(spring(p[k], want, (k === 'x' ? v.x : k === 'y' ? v.y : 0) ?? 0, (n) => { p[k] = n; paint(id) }, { ...(k === 'lift' ? { response: 0.3, damping: 0.8 } : feel), el: root }))
    }
    runs.set(id, list)
  }
  const room = () => {
    const print = prints()[0]
    return { w: Math.max(0, (root!.clientWidth - (print?.offsetWidth ?? 120)) / 2 - 6), h: Math.max(0, (root!.clientHeight - (print?.offsetHeight ?? 150)) / 2 - 6) }
  }
  const scatter = (jump = false) => {
    const { w, h } = room()
    photos.forEach((p, i) => {
      // Round the table by the golden angle, so they overlap but every one shows.
      const a = i * 2.4 + rand() * 0.6
      const d = Math.sqrt((i + 0.6) / photos.length)
      const spot = { x: Math.cos(a) * d * w, y: Math.sin(a) * d * h, r: (rand() - 0.5) * 26 }
      if (jump) { spots.set(p.id, { ...spot, z: ++top, lift: 0 }); paint(p.id) } else { halt(p.id); to(p.id, spot, {}, { response: 0.6, damping: 0.72 }) }
    })
    s.set({ tidy: false })
  }
  const tidy = () => {
    const print = prints()[0]
    if (!print || !root) return
    const [pw, ph] = [print.offsetWidth, print.offsetHeight]
    // As many to a row as keeps the overlap even both ways.
    const cols = clamp(Math.round(Math.sqrt((photos.length * root.clientWidth * ph) / (root.clientHeight * pw))), 1, photos.length)
    const rows = Math.ceil(photos.length / cols)
    const [sx, sy] = [Math.min(pw + 14, (root.clientWidth - pw - 12) / Math.max(1, cols - 1)), Math.min(ph + 12, (root.clientHeight - ph - 12) / Math.max(1, rows - 1))]
    photos.forEach((p, i) => {
      const inRow = Math.floor(i / cols) === rows - 1 ? photos.length - (rows - 1) * cols : cols
      halt(p.id)
      to(p.id, { x: ((i % cols) - (inRow - 1) / 2) * sx, y: (Math.floor(i / cols) - (rows - 1) / 2) * sy, r: 0 }, {}, { response: 0.5 + i * 0.02, damping: 0.82 })
    })
    s.set({ tidy: true })
  }
  const raise = (id: string) => { const p = spots.get(id); if (p && p.z !== top) { p.z = ++top; paint(id) } }
  const onDown = (e: PointerEvent) => {
    const print = (e.target as Element).closest<HTMLElement>('[data-slot="photo-pile-print"]')
    if (!print || e.button !== 0) return
    const id = print.dataset.id!
    const p = spots.get(id)
    if (!p) return
    halt(id)
    raise(id)
    to(id, { lift: 1 })
    const from = { x: p.x, y: p.y, r: p.r }
    const b = print.getBoundingClientRect()
    // Held off centre, it swings from where the finger is.
    const off = (e.clientX - (b.left + b.width / 2)) / b.width
    const [vx, vy] = [createVelocityTracker(), createVelocityTracker()]
    let moved = false
    stopDrag?.()
    stopDrag = bindDrag(print, e, {
      threshold: 3,
      onStart: () => { moved = true; print.toggleAttribute('data-dragging', true) },
      onMove: (m) => {
        vx.add(m.event.timeStamp, m.x)
        vy.add(m.event.timeStamp, m.y)
        p.x = from.x + m.x - e.clientX
        p.y = from.y + m.y - e.clientY
        p.r = from.r + clamp(vx.velocity(m.event.timeStamp) * 5, -8, 8) - off * 4
        paint(id)
      },
      onEnd: (end) => {
        print.removeAttribute('data-dragging')
        if (!moved) return
        const v = { x: vx.velocity(end.timeStamp), y: vy.velocity(end.timeStamp) }
        const { w, h } = room()
        to(id, { x: clamp(p.x + projectDistance(v.x, 0.996), -w, w), y: clamp(p.y + projectDistance(v.y, 0.996), -h, h), r: p.r + clamp(v.x * 14, -40, 40), lift: 0 }, v, { response: 0.55, damping: 0.86 })
        s.set({ tidy: false })
        opts.onPick?.({ id })
      },
    })
    print.addEventListener('pointerup', () => { if (!moved) { to(id, { lift: 0 }); opts.onPick?.({ id }) } }, { once: true })
  }
  const onKey = (e: KeyboardEvent) => {
    const print = (e.target as Element).closest<HTMLElement>('[data-slot="photo-pile-print"]')
    const by = ({ ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] } as Record<string, number[]>)[e.key]
    if (!print || !by) return
    e.preventDefault()
    const id = print.dataset.id!
    const p = spots.get(id)!
    const { w, h } = room()
    halt(id)
    raise(id)
    to(id, { x: clamp(p.x + by[0], -w, w), y: clamp(p.y + by[1], -h, h) }, {}, { response: 0.28, damping: 0.8 })
  }
  const onFocus = (e: FocusEvent) => { const p = (e.target as Element).closest<HTMLElement>('[data-slot="photo-pile-print"]'); if (p?.matches(':focus-visible')) raise(p.dataset.id!) }
  const sync = () => { if (photos.some((p) => !spots.has(p.id))) scatter(true); photos.forEach((p) => paint(p.id)) }
  draw()
  return {
    ...s,
    mount(node?: HTMLElement) {
      root = node?.querySelector<HTMLElement>('[data-slot="photo-pile-table"]') ?? node
      if (!root) return
      sync()
      root.addEventListener('pointerdown', onDown)
      root.addEventListener('keydown', onKey)
      root.addEventListener('focusin', onFocus)
      watch = new MutationObserver(sync)
      watch.observe(root, { childList: true })
      let was = root.clientWidth
      sizes = new ResizeObserver(() => { if (root && Math.abs(root.clientWidth - was) > 2) { was = root.clientWidth; if (s.getState().tidy) tidy(); else scatter(true) } })
      sizes.observe(root)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onPick: next.onPick ?? opts.onPick } },
    setPhotos(next: PilePhoto[]) { if (next !== photos) { photos = next ?? []; draw() } },
    setLabel(label: string | undefined) { s.set({ label: label ?? 'Photos' }) },
    /** Lay the photos out in rows, or throw them on the table again. */
    toggle() { if (s.getState().tidy) scatter(); else tidy() },
    destroy() {
      runs.forEach((l) => l.forEach((r) => r.stop()))
      stopDrag?.()
      watch?.disconnect()
      sizes?.disconnect()
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('keydown', onKey)
      root?.removeEventListener('focusin', onFocus)
    },
  }
}
