// Spotlight cards: a soft light follows the pointer across a grid of cards, lighting
// each card's border and surface where it passes, including cards next to the one under
// the pointer. Each [data-slot=spotlight-card] gets --spot-x/--spot-y (relative to itself).

export interface SpotlightItem {
  id: string
  title: string
  body?: string
  /** An emoji or a character, shown in a tile above the title. */
  icon?: string
  /** The tile's colour, as a hue (0 to 360). */
  hue?: number
}

export interface SpotlightState<T extends SpotlightItem = SpotlightItem> {
  items: T[]
}

export interface Spotlight<T extends SpotlightItem = SpotlightItem> {
  getState(): SpotlightState<T>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setItems(items: T[]): void
  destroy(): void
}

export function createSpotlight<T extends SpotlightItem>(options: { items: T[] }): Spotlight<T> {
  let state: SpotlightState<T> = { items: options.items }
  let root: HTMLElement | undefined
  let frame = 0
  let pointer = { x: 0, y: 0 }
  const listeners = new Set<() => void>()
  // One write per frame, however many pointer events arrive.
  const paint = () => {
    frame = 0
    root?.querySelectorAll<HTMLElement>('[data-slot="spotlight-card"]').forEach((card) => {
      const r = card.getBoundingClientRect()
      card.style.setProperty('--spot-x', `${(pointer.x - r.left).toFixed(1)}px`)
      card.style.setProperty('--spot-y', `${(pointer.y - r.top).toFixed(1)}px`)
    })
  }
  const onMove = (e: PointerEvent) => {
    pointer = { x: e.clientX, y: e.clientY }
    root?.setAttribute('data-lit', '')
    if (!frame) frame = requestAnimationFrame(paint)
  }
  const onLeave = () => root?.removeAttribute('data-lit')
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
    setItems(items) {
      if (items === state.items) return
      state = { items }
      listeners.forEach((l) => l())
    },
    destroy() {
      cancelAnimationFrame(frame)
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
    },
  }
}
