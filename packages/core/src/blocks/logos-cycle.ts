// Logos, cycling: a wall of customer names where, every few seconds, one tile flips over to a
// name that wasn't showing.
import { store } from '../store'
import { logoViews, type Logo } from './logo-mark'
export type { Logo }

export function createLogosCycle(options: { heading?: string; logos: Logo[]; visible?: number }) {
  let logos = options.logos ?? []
  let count = options.visible ?? 6
  let timer: ReturnType<typeof setInterval> | undefined
  let slot = 0
  let showing: Logo[] = []
  let views = logoViews(logos)
  const cells = () => showing.map((x, i) => { const v = views[logos.indexOf(x)]; return { id: `${i}`, ...v, key: `${i}-${v.name}` } })
  const reset = () => {
    showing = logos.slice(0, count)
    slot = 0
  }
  reset()
  const s = store({ heading: options.heading ?? '', cells: cells() })
  const step = () => {
    const hidden = logos.filter((l) => !showing.includes(l))
    if (!hidden.length) return
    // Swap a different tile each time, in a scattered order.
    slot = (slot + 4) % showing.length
    showing = showing.map((n, i) => (i === slot ? hidden[Math.floor(Math.random() * hidden.length)] : n))
    s.set({ cells: cells() })
  }
  return {
    ...s,
    mount(_el?: HTMLElement) {
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(step, 2200)
    },
    setHeading: (v: string | undefined) => s.set({ heading: v ?? '' }),
    setLogos(v: Logo[]) {
      logos = v ?? []
      views = logoViews(logos)
      reset()
      s.set({ cells: cells() })
    },
    setVisible(v: number | undefined) {
      count = v ?? 6
      reset()
      s.set({ cells: cells() })
    },
    destroy() {
      clearInterval(timer)
    },
  }
}
