// Hover preview: a list of links; hovering one shows its preview card trailing the
// pointer, leaning with the pointer's speed, and swapping content as you move down.
import { follow } from '../follow'
import { store } from '../store'

export interface PreviewItem { id: string; title: string; meta?: string; color?: string; image?: string }
export interface HoverPreviewState<T extends PreviewItem = PreviewItem> { items: T[]; active: T | null; open: boolean; current: T }

export function createHoverPreview<T extends PreviewItem>(options: { items: T[] }) {
  const items0 = options.items ?? []
  const s = store<HoverPreviewState<T>>({ items: items0, active: null, open: false, current: items0[0] })
  let root: HTMLElement | undefined
  let lastX = 0
  const motion = follow({ x: 0, y: 0, tilt: 0 }, ({ x, y, tilt }) => {
    root?.style.setProperty('--preview-x', `${x.toFixed(1)}px`)
    root?.style.setProperty('--preview-y', `${y.toFixed(1)}px`)
    root?.style.setProperty('--preview-tilt', `${tilt.toFixed(2)}deg`)
  }, 110)
  const onMove = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    // Leans in the direction of travel, proportional to speed.
    const tilt = Math.max(-12, Math.min(12, (e.clientX - lastX) * 0.6))
    lastX = e.clientX
    if (!s.getState().open) motion.snap({ x, y })
    motion.set({ x, y, tilt })
    const row = (e.target as Element).closest<HTMLElement>('[data-slot="hover-preview-item"]')
    const item = row ? s.getState().items.find((i) => i.id === row.dataset.id) ?? null : null
    if (item !== s.getState().active) s.set({ active: item, open: !!item, current: item ?? s.getState().current })
  }
  const onLeave = () => {
    s.set({ active: null, open: false })
    motion.set({ tilt: 0 })
  }
  return {
    ...s,
    mount(el: HTMLElement) {
      root = el
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
    },
    setItems(items: T[]) {
      if (items === s.getState().items) return
      s.set({ items: items ?? [], current: items?.[0] })
    },
    destroy() {
      motion.stop()
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
    },
  }
}
