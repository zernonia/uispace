// Dock state, shared by every framework's Dock.
// Items near the pointer grow (each [data-slot=dock-item] gets --dock-scale) and push their
// neighbours aside; clicking one bounces it. Sizes follow the pointer through one animation
// frame loop that eases every item toward its target, so a moving pointer never restarts a
// transition: the motion stays continuous however fast the pointer events arrive.
import { animate } from 'animejs'

export interface DockItem {
  id: string
  label: string
  /** Text or an emoji shown in the tile. */
  icon?: string
  color?: string
}

export interface DockState<T extends DockItem = DockItem> {
  items: T[]
}

export interface DockOptions<T extends DockItem = DockItem> {
  items: T[]
  /** How much the item under the pointer grows (default 1.7). */
  magnification?: number
  /** How far, in px, the growth reaches either side of the pointer (default 150). */
  reach?: number
  onSelect?: (event: { item: T }) => void
}

export interface Dock<T extends DockItem = DockItem> {
  getState(): DockState<T>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setItems(items: T[]): void
  setOptions(options: Pick<DockOptions<T>, 'onSelect'>): void
  select(id: string): void
  destroy(): void
}

export function createDock<T extends DockItem>(options: DockOptions<T>): Dock<T> {
  let opts = options
  let state: DockState<T> = { items: options.items }
  let root: HTMLElement | undefined
  const listeners = new Set<() => void>()
  const scales = new WeakMap<HTMLElement, number>()
  let pointer: number | null = null
  let frame = 0
  let last = 0

  const items = () => [...(root?.querySelectorAll<HTMLElement>('[data-slot="dock-item"]') ?? [])]

  // Targets come from where each item would sit at rest, so growing items moving under the
  // pointer don't feed back into their own size (which makes the row shimmer).
  const targets = () => {
    const els = items()
    const max = opts.magnification ?? 1.7
    const reach = opts.reach ?? 150
    if (pointer === null || !els.length) return els.map(() => 1)
    const first = els[0].getBoundingClientRect()
    const size = first.width / (scales.get(els[0]) ?? 1)
    const gap = els.length > 1 ? parseFloat(getComputedStyle(root!).columnGap) || 0 : 0
    const rowWidth = els.length * size + (els.length - 1) * gap
    const rootBox = root!.getBoundingClientRect()
    const start = rootBox.left + (rootBox.width - rowWidth) / 2
    return els.map((_, i) => {
      const d = Math.abs(pointer! - (start + i * (size + gap) + size / 2))
      // Cosine falloff: full growth under the pointer, none past `reach`.
      return 1 + (max - 1) * (d >= reach ? 0 : (Math.cos((d / reach) * Math.PI) + 1) / 2)
    })
  }

  const tick = (now: number) => {
    const dt = Math.min(64, now - (last || now))
    last = now
    // Critically damped ease toward the target: about 90% of the way in ~150ms.
    const k = 1 - Math.exp(-dt / 65)
    const els = items()
    const goal = targets()
    let moving = false
    els.forEach((el, i) => {
      const v = scales.get(el) ?? 1
      const next = Math.abs(goal[i] - v) < 0.0005 ? goal[i] : v + (goal[i] - v) * k
      if (next !== goal[i]) moving = true
      scales.set(el, next)
      el.style.setProperty('--dock-scale', next.toFixed(4))
    })
    frame = moving ? requestAnimationFrame(tick) : 0
    if (!frame) last = 0
  }
  const run = () => {
    if (!frame) frame = requestAnimationFrame(tick)
  }
  const onMove = (e: PointerEvent) => {
    pointer = e.clientX
    run()
  }
  const onLeave = () => {
    pointer = null
    run()
  }

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    mount(el) {
      root = el
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
    },
    setItems(next) {
      if (next === state.items) return
      state = { items: next }
      listeners.forEach((l) => l())
    },
    setOptions(next) {
      opts = { ...opts, ...next }
    },
    select(id) {
      const item = state.items.find((i) => i.id === id)
      if (!item) return
      const icon = root?.querySelector<HTMLElement>(`[data-slot="dock-item"][data-id="${CSS.escape(id)}"] [data-slot="dock-icon"]`)
      if (icon) animate(icon, { y: [0, -18, 0, -6, 0], duration: 700, ease: 'outQuad' })
      opts.onSelect?.({ item })
    },
    destroy() {
      cancelAnimationFrame(frame)
      frame = 0
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
    },
  }
}
