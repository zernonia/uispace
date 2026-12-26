// Orbit: people, logos or tools circling a centre on one or more rings. The rings slow to a stop
// under the pointer or focus, so any of them can be read and pressed; off screen nothing runs.
import { store } from '../store'
import { follow, type Follower } from '../follow'

export interface OrbitItem { id: string; label: string; text?: string; image?: string; icon?: string; color?: string; ring?: number }
type Options = { items: OrbitItem[]; seconds?: number; rings?: number; label?: string; onSelect?: (e: { item: OrbitItem }) => void }

export function createOrbit(options: Options) {
  let opts = options
  let items = options.items ?? []
  let root: HTMLElement | undefined
  let frame = 0
  let last = 0
  let angle = 0
  let seen = false
  let speed: Follower<'k'> | undefined
  let k = 1
  let io: IntersectionObserver | undefined
  let on = ''
  const s = store({ rings: [] as { id: number; r: number; dir: number }[], items: [] as (OrbitItem & { at: number; r: number; dir: number; on: boolean; i: number; image: string; icon: string; text: string; color: string })[], label: options.label ?? 'In orbit', on: '' })
  const draw = () => {
    const auto = opts.rings ?? (items.length > 9 ? 3 : items.length > 5 ? 2 : 1)
    const ringOf = items.map((x, i) => Math.min(auto, x.ring ?? 1 + (auto === 1 ? 0 : i % auto)))
    const count = Array.from({ length: auto }, (_, r) => ringOf.filter((x) => x === r + 1).length)
    const seat = Array(auto).fill(0)
    s.set({
      on,
      rings: count.map((_, i) => ({ id: i + 1, r: auto === 1 ? 1 : 0.52 + (0.48 * i) / (auto - 1), dir: i % 2 ? -1 : 1 })),
      items: items.map((x, i) => {
        const r = ringOf[i] - 1
        // Outer rings start turned a little, so nobody lines up.
        return { ...x, i, image: x.image ?? '', icon: x.icon ?? '', text: x.text ?? '', color: x.color ?? '', at: (seat[r]++ / count[r]) * 360 + r * 37, r: auto === 1 ? 1 : 0.52 + (0.48 * r) / (auto - 1), dir: r % 2 ? -1 : 1, on: x.id === on }
      }),
    })
    if (root) requestAnimationFrame(paint)
  }
  /** Moves each item itself: a variable on the root would restyle everything inside it, every frame. */
  const paint = () => {
    const list = s.getState().items
    root?.querySelectorAll<HTMLElement>('[data-slot="orbit-item"]').forEach((el, i) => {
      const x = list[i]
      if (!x) return
      const a = ((x.at + angle * x.dir) * Math.PI) / 180
      el.style.transform = `translate(calc(${Math.cos(a).toFixed(5)} * var(--d)), calc(${Math.sin(a).toFixed(5)} * var(--d)))`
    })
  }
  const tick = (t: number) => {
    frame = 0
    const dt = last ? Math.min(64, t - last) : 0
    last = t
    angle = (angle + (dt / 1000 / (opts.seconds ?? 28)) * 360 * k) % 360
    paint()
    if (seen && k > 0.002) frame = requestAnimationFrame(tick)
    else last = 0
  }
  const play = () => { if (!frame && seen && !matchMedia('(prefers-reduced-motion: reduce)').matches) frame = requestAnimationFrame(tick) }
  const pace = (to: number) => { speed?.set({ k: to }); if (to) play() }
  const idOf = (e: Event) => (e.target as Element).closest<HTMLElement>('[data-slot="orbit-item"]')?.dataset.id ?? ''
  const show = (id: string) => { if (id !== on) { on = id; draw() } pace(id ? 0 : over ? 0.18 : 1) }
  let over = false
  const onOver = (e: PointerEvent) => { over = true; show(idOf(e)) }
  const onOut = (e: PointerEvent) => { if (root?.contains(e.relatedTarget as Node)) return; over = false; if (!root?.querySelector(':focus-visible')) show('') }
  const onFocus = (e: FocusEvent) => show(idOf(e))
  const onBlur = (e: FocusEvent) => { if (!root?.contains(e.relatedTarget as Node) && !over) show('') }
  const onKey = (e: KeyboardEvent) => {
    const list = [...(root?.querySelectorAll<HTMLElement>('[data-slot="orbit-item"]') ?? [])]
    const i = list.indexOf(document.activeElement as HTMLElement)
    const by = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key]
    if (i < 0 || !by) return
    e.preventDefault()
    list[(i + by + list.length) % list.length].focus()
  }
  draw()
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      speed = follow({ k: 1 }, (v) => { k = v.k; if (k > 0.002) play() }, 220)
      paint()
      el.addEventListener('pointerover', onOver)
      el.addEventListener('pointerout', onOut)
      el.addEventListener('focusin', onFocus)
      el.addEventListener('focusout', onBlur)
      el.addEventListener('keydown', onKey)
      io = new IntersectionObserver(([x]) => { seen = x.isIntersecting; play() })
      io.observe(el)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onSelect: next.onSelect ?? opts.onSelect } },
    setItems(next: OrbitItem[]) { if (next !== items) { items = next ?? []; draw() } },
    setSeconds(seconds: number | undefined) { opts = { ...opts, seconds } },
    setRings(rings: number | undefined) { opts = { ...opts, rings }; draw() },
    setLabel(label: string | undefined) { s.set({ label: label ?? 'In orbit' }) },
    /** Choose one: pass its id. */
    pick(id: string) { const item = items.find((x) => x.id === id); if (item) opts.onSelect?.({ item }) },
    destroy() {
      cancelAnimationFrame(frame)
      speed?.stop()
      io?.disconnect()
      root?.removeEventListener('pointerover', onOver)
      root?.removeEventListener('pointerout', onOut)
      root?.removeEventListener('focusin', onFocus)
      root?.removeEventListener('focusout', onBlur)
      root?.removeEventListener('keydown', onKey)
    },
  }
}
