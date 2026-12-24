// Sortable list: drag a row by its handle; the others slide aside to make room, and on
// release everything springs into its new place (FLIP). Frameworks render
// [data-slot=sortable-item][data-id] rows (each with a [data-slot=sortable-handle]).
import { bindDrag } from '@ui-sdk/core'
import { animate } from 'animejs'
import { timing } from '../motion'
import { store } from '../store'

export interface SortableItem {
  id: string
  label: string
  /** A second, quieter line. */
  meta?: string
  /** A small square picture before the label. */
  image?: string
}
export interface SortableState<T extends SortableItem = SortableItem> { items: T[] }

export function createSortableList<T extends SortableItem>(options: { items: T[]; onReorder?: (e: { items: T[]; item: T; from: number; to: number }) => void }) {
  let opts = options
  const s = store<SortableState<T>>({ items: options.items ?? [] })
  let root: HTMLElement | undefined
  let flush: () => unknown = () => {}
  let stopDrag: (() => void) | undefined
  const rows = () => [...(root?.querySelectorAll<HTMLElement>('[data-slot="sortable-item"]') ?? [])]
  const SPRING = { type: 'spring', stiffness: 380, damping: 32 } as const

  const onDown = (e: PointerEvent) => {
    const handle = (e.target as Element).closest('[data-slot="sortable-handle"]')
    const row = handle?.closest<HTMLElement>('[data-slot="sortable-item"]')
    if (!row) return
    e.preventDefault()
    const list = rows()
    const from = list.indexOf(row)
    const slots = list.map((r) => r.getBoundingClientRect())
    const gap = list.length > 1 ? slots[1].top - slots[0].bottom : 0
    const step = row.offsetHeight + gap
    let to = from
    row.setAttribute('data-dragging', '')
    stopDrag = bindDrag(root!, e, {
      threshold: 0,
      onMove: (m) => {
        const dy = m.y - e.clientY
        row.style.translate = `0 ${dy}px`
        const centre = slots[from].top + slots[from].height / 2 + dy
        to = slots.findIndex((r, i) => (i === slots.length - 1 ? true : centre < (r.bottom + slots[i + 1].top) / 2))
        // The rows between where it was and where it would land step aside.
        list.forEach((r, i) => {
          if (r === row) return
          const shift = from < to && i > from && i <= to ? -step : from > to && i < from && i >= to ? step : 0
          r.style.translate = `0 ${shift}px`
        })
      },
      onEnd: async () => {
        // FLIP: note where everything is drawn, apply the new order, then animate from there.
        const before = new Map(list.map((r) => [r.dataset.id!, r.getBoundingClientRect().top]))
        list.forEach((r) => (r.style.translate = ''))
        row.removeAttribute('data-dragging')
        if (to !== from) {
          const items = [...s.getState().items]
          const [moved] = items.splice(from, 1)
          items.splice(to, 0, moved)
          s.set({ items })
          await flush()
          opts.onReorder?.({ items, item: moved, from, to })
        }
        for (const r of rows()) {
          const dy = (before.get(r.dataset.id!) ?? 0) - r.getBoundingClientRect().top
          if (Math.abs(dy) > 0.5) animate(r, { translateY: [dy, 0], ...timing(SPRING, r) })
        }
      },
    })
  }
  const onKey = (e: KeyboardEvent) => {
    // Alt+Arrow moves the focused row.
    const row = (e.target as Element).closest<HTMLElement>('[data-slot="sortable-item"]')
    if (!row || !e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return
    e.preventDefault()
    const items = [...s.getState().items]
    const from = items.findIndex((i) => i.id === row.dataset.id)
    const to = Math.max(0, Math.min(items.length - 1, from + (e.key === 'ArrowUp' ? -1 : 1)))
    if (to === from) return
    const [moved] = items.splice(from, 1)
    items.splice(to, 0, moved)
    s.set({ items })
    opts.onReorder?.({ items, item: moved, from, to })
    void Promise.resolve(flush()).then(() => root?.querySelector<HTMLElement>(`[data-slot="sortable-item"][data-id="${CSS.escape(moved.id)}"] [data-slot="sortable-handle"]`)?.focus())
  }
  return {
    ...s,
    mount(el: HTMLElement, apply: () => unknown) {
      root = el
      flush = apply
      el.addEventListener('pointerdown', onDown)
      el.addEventListener('keydown', onKey)
    },
    setItems(next: T[]) {
      if (next === s.getState().items) return
      s.set({ items: next ?? [] })
    },
    setOptions(next: { onReorder?: (e: { items: T[]; item: T; from: number; to: number }) => void }) {
      opts = { ...opts, ...next }
    },
    destroy() {
      stopDrag?.()
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('keydown', onKey)
    },
  }
}
