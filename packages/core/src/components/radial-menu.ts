// Radial menu: a round button that fans its actions out in an arc, one after another
// (each item gets --angle and --i); choosing one or pressing Escape folds them back.
import { store } from '../store'

export interface RadialItem { id: string; label: string; icon: string }
export interface RadialMenuState<T extends RadialItem = RadialItem> { open: boolean; items: (T & { angle: string; i: number })[] }

export function createRadialMenu<T extends RadialItem>(options: { items: T[]; onSelect?: (e: { item: T }) => void }) {
  let opts = options
  const place = (items: T[], open: boolean): RadialMenuState<T> => ({
    open,
    // Spread over a half circle above the button.
    items: items.map((it, i) => ({ ...it, i, angle: `${-180 + (180 / Math.max(1, items.length - 1)) * i}deg` })),
  })
  let items = options.items ?? []
  const s = store<RadialMenuState<T>>(place(items, false))
  let root: HTMLElement | undefined
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && s.getState().open) api.toggle()
  }
  const onOutside = (e: PointerEvent) => {
    if (s.getState().open && !root?.contains(e.target as Node)) api.toggle()
  }
  const api = {
    ...s,
    mount(el: HTMLElement) {
      root = el
      el.addEventListener('keydown', onKey)
      document.addEventListener('pointerdown', onOutside)
    },
    setItems(next: T[]) {
      if (next === items) return
      items = next ?? []
      s.set(place(items, s.getState().open))
    },
    setOptions(next: { onSelect?: (e: { item: T }) => void }) {
      opts = { ...opts, ...next }
    },
    toggle() {
      s.set(place(items, !s.getState().open))
    },
    select(id: string) {
      const item = items.find((i) => i.id === id)
      s.set(place(items, false))
      if (item) opts.onSelect?.({ item })
    },
    destroy() {
      root?.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onOutside)
    },
  }
  return api
}
