// Dock state, shared by every framework's Dock.
// Items near the pointer grow (each [data-slot=dock-item] gets --dock-scale, eased by a
// spring) and push their neighbours aside; clicking one bounces it.
import { animate } from 'animejs'
import { spring, type SpringRun } from '../physics'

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
  const scales = new WeakMap<HTMLElement, { value: number; run?: SpringRun }>()

  const items = () => [...(root?.querySelectorAll<HTMLElement>('[data-slot="dock-item"]') ?? [])]
  const springTo = (el: HTMLElement, target: number) => {
    const s = scales.get(el) ?? { value: 1 }
    scales.set(el, s)
    if (Math.abs(s.value - target) < 0.001 && !s.run) return
    s.run?.stop()
    s.run = spring(s.value, target, 0, (v) => {
      s.value = v
      el.style.setProperty('--dock-scale', v.toFixed(4))
    }, { response: 0.22, damping: 0.9 })
  }
  const onMove = (e: PointerEvent) => {
    const max = opts.magnification ?? 1.7
    const reach = opts.reach ?? 150
    for (const el of items()) {
      const r = el.getBoundingClientRect()
      const d = Math.abs(e.clientX - (r.left + r.width / 2))
      // Cosine falloff: full growth under the pointer, none past `reach`.
      const t = d >= reach ? 0 : (Math.cos((d / reach) * Math.PI) + 1) / 2
      springTo(el, 1 + (max - 1) * t)
    }
  }
  const onLeave = () => items().forEach((el) => springTo(el, 1))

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
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
    },
  }
}
