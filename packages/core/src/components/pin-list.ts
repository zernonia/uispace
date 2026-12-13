// Pin list: a list where pinning an item flies it up into the pinned group (and unpinning
// sends it back), with the rest of the list making room.
import { animate } from 'animejs'
import { store } from '../store'
import { timing } from '../motion'

export interface PinItem { id: string; title: string; meta?: string; pinned?: boolean }

const SPRING = /* @__PURE__ */ timing({ type: 'spring', stiffness: 320, damping: 30 })

export function createPinList(options: { items: PinItem[]; onPinChange?: (e: { item: PinItem; pinned: boolean }) => void }) {
  let opts = options
  let items = (options.items ?? []).map((i) => ({ ...i, pinned: !!i.pinned }))
  let root: HTMLElement | undefined
  const build = () => ({ pinned: items.filter((i) => i.pinned), rest: items.filter((i) => !i.pinned) })
  const s = store(build())
  const glide = (change: () => void) => {
    const before = new Map<string, DOMRect>()
    root?.querySelectorAll<HTMLElement>('[data-slot="pin-list-item"]').forEach((el) => before.set(el.dataset.id!, el.getBoundingClientRect()))
    change()
    if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    requestAnimationFrame(() => {
      root?.querySelectorAll<HTMLElement>('[data-slot="pin-list-item"]').forEach((el) => {
        const was = before.get(el.dataset.id!)
        if (!was) return
        const now = el.getBoundingClientRect()
        const dy = was.top - now.top
        if (Math.abs(dy) > 0.5) animate(el, { translateY: [dy, 0], ...SPRING, onComplete: () => el.style.removeProperty('transform') })
      })
    })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
    },
    setOptions(next: { onPinChange?: (e: { item: PinItem; pinned: boolean }) => void }) {
      opts = { ...opts, ...next }
    },
    setItems(next: PinItem[]) {
      items = (next ?? []).map((i) => ({ ...i, pinned: !!i.pinned }))
      s.set(build())
    },
    toggle(id: string) {
      const item = items.find((i) => i.id === id)
      if (!item) return
      glide(() => {
        item.pinned = !item.pinned
        // A newly pinned item goes to the end of the pinned group.
        items = [...items.filter((i) => i !== item), item].sort((a, b) => Number(b.pinned) - Number(a.pinned))
        s.set(build())
      })
      opts.onPinChange?.({ item: { ...item }, pinned: item.pinned })
      requestAnimationFrame(() => root?.querySelector<HTMLElement>(`[data-slot="pin-list-item"][data-id="${CSS.escape(id)}"] [data-slot="pin-list-pin"]`)?.focus())
    },
    destroy() {},
  }
}
