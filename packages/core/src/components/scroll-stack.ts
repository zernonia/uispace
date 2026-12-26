// Scroll stack: cards that pin under each other as you scroll, each one sinking back a little as
// the next lands on top. The browser does the pinning (position: sticky); this only sets the depth.
import { store } from '../store'

export interface ScrollStackItem { id: string; title: string; text?: string; image?: string; eyebrow?: string; color?: string }
type Options = { items: ScrollStackItem[]; depth?: number; label?: string }

export const scrollerOf = (el: HTMLElement | null | undefined): HTMLElement | Window => {
  for (let p = el?.parentElement; p && p !== document.body; p = p.parentElement) if (/auto|scroll|overlay/.test(getComputedStyle(p).overflowY)) return p
  return window
}

export function createScrollStack(options: Options) {
  let depth = options.depth ?? 0.06
  let root: HTMLElement | undefined
  let from: HTMLElement | Window | undefined
  let frame = 0
  const view = (items: ScrollStackItem[]) => (items ?? []).map((x, i) => ({ id: x.id, title: x.title, text: x.text ?? '', image: x.image ?? '', eyebrow: x.eyebrow ?? '', color: x.color ?? '', i, n: i + 1 }))
  const s = store({ items: view(options.items), label: options.label ?? 'Cards' })
  const paint = () => {
    frame = 0
    const cards = root?.querySelectorAll<HTMLElement>('[data-slot="scroll-stack-item"]')
    if (!cards?.length) return
    const boxes = [...cards].map((c) => c.getBoundingClientRect())
    const gap = parseFloat(getComputedStyle(root!).getPropertyValue('--peek')) || 14
    boxes.forEach((r, i) => {
      // How many of the cards after this one have landed on it, counted in parts.
      let over = 0
      for (let j = i + 1; j < boxes.length; j++) over += Math.min(1, Math.max(0, 1 - (boxes[j].top - r.top - gap * (j - i)) / r.height))
      const card = cards[i].firstElementChild as HTMLElement | null
      card?.style.setProperty('--over', over.toFixed(3))
      card?.style.setProperty('--sink', (over * depth).toFixed(4))
    })
  }
  const ask = () => { frame ||= requestAnimationFrame(paint) }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      from = scrollerOf(el)
      from.addEventListener('scroll', ask, { passive: true })
      addEventListener('resize', ask)
      paint()
    },
    setItems(items: ScrollStackItem[]) { s.set({ items: view(items) }); ask() },
    setDepth(d: number | undefined) { depth = d ?? 0.06; ask() },
    setLabel(label: string | undefined) { s.set({ label: label ?? 'Cards' }) },
    destroy() { cancelAnimationFrame(frame); from?.removeEventListener('scroll', ask); removeEventListener('resize', ask) },
  }
}
