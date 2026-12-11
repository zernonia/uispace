// Animated tooltip: a row of avatars; hovering one springs up a name card that swings with
// the pointer's sideways motion, like it's hanging from a thread.
import { store } from '../store'
import { follow } from '../follow'

export interface TooltipPerson { id: string; name: string; role: string; initials: string; color: string; image?: string }

export function createAnimatedTooltip(options: { items: TooltipPerson[] }) {
  let root: HTMLElement | undefined
  let swing: ReturnType<typeof follow<'r' | 'x'>> | undefined
  let lastX = 0
  const s = store({ items: options.items ?? [], hovered: null as string | null })
  const onMove = (e: PointerEvent) => {
    const item = (e.target as Element).closest<HTMLElement>('[data-slot="animated-tooltip-item"]')
    if (!item) return
    const r = item.getBoundingClientRect()
    const off = (e.clientX - r.left) / r.width - 0.5
    const v = e.clientX - lastX
    lastX = e.clientX
    swing?.set({ r: Math.max(-18, Math.min(18, off * 30 + v * 0.8)), x: off * 16 })
  }
  const onOver = (e: PointerEvent) => {
    const item = (e.target as Element).closest<HTMLElement>('[data-slot="animated-tooltip-item"]')
    const id = item?.dataset.id ?? null
    if (id !== s.getState().hovered) {
      s.set({ hovered: id })
      swing?.snap({ r: 0, x: 0 })
    }
  }
  const onLeave = () => s.set({ hovered: null })
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      swing = follow({ r: 0, x: 0 }, (v) => {
        el.style.setProperty('--tip-rotate', `${v.r}deg`)
        el.style.setProperty('--tip-x', `${v.x}px`)
      }, 120)
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerover', onOver)
      el.addEventListener('pointerleave', onLeave)
    },
    setItems(next: TooltipPerson[]) {
      s.set({ items: next ?? [] })
    },
    focusItem(id: string | null) {
      s.set({ hovered: id })
    },
    destroy() {
      swing?.stop()
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerover', onOver)
      root?.removeEventListener('pointerleave', onLeave)
    },
  }
}
