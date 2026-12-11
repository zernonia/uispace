// One testimonial at a time: quotes slide in from the side you are heading, move on by
// themselves (pausing under the pointer or focus), and the dots show where you are.
import { store } from '../store'

export interface Quote { id: string; quote: string; name: string; role: string; /** A portrait. */ avatar?: string }
type Options = { heading?: string; items: Quote[]; interval?: number }

export function createTestimonialsCarousel(options: Options) {
  let opts = options
  let items = options.items ?? []
  let index = 0
  let timer: ReturnType<typeof setInterval> | undefined
  let root: HTMLElement | undefined
  let paused = false
  const initials = (n: string) => n.split(/\s+/).map((p) => p[0]).slice(0, 2).join('')
  const view = () => items.map((q, i) => ({ ...q, initials: initials(q.name), n: i, active: i === index, label: `${i + 1} of ${items.length}`, dot: `Show quote ${i + 1}` }))
  const s = store({ heading: options.heading ?? '', items: view(), direction: 'next' as 'next' | 'prev', live: 'off' as 'off' | 'polite' })
  const go = (to: number, direction: 'next' | 'prev', live: 'off' | 'polite') => {
    if (!items.length) return
    index = (to + items.length) % items.length
    s.set({ items: view(), direction, live })
  }
  const start = () => {
    clearInterval(timer)
    if (items.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timer = setInterval(() => !paused && go(index + 1, 'next', 'off'), opts.interval ?? 6000)
  }
  const pause = () => (paused = true)
  const resume = () => setTimeout(() => (paused = !!(root?.matches(':hover') || root?.contains(document.activeElement))), 0)
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('pointerenter', pause)
      el?.addEventListener('pointerleave', resume)
      el?.addEventListener('focusin', pause)
      el?.addEventListener('focusout', resume)
      start()
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setHeading: (v: string | undefined) => s.set({ heading: v ?? '' }),
    setItems(v: Quote[]) {
      items = v ?? []
      index = Math.min(index, Math.max(items.length - 1, 0))
      s.set({ items: view() })
    },
    setInterval(v: number | undefined) {
      opts = { ...opts, interval: v }
      start()
    },
    next: () => go(index + 1, 'next', 'polite'),
    prev: () => go(index - 1, 'prev', 'polite'),
    show: (i: number) => go(i, i >= index ? 'next' : 'prev', 'polite'),
    destroy() {
      clearInterval(timer)
      root?.removeEventListener('pointerenter', pause)
      root?.removeEventListener('pointerleave', resume)
      root?.removeEventListener('focusin', pause)
      root?.removeEventListener('focusout', resume)
    },
  }
}
