// Logos in a strip that scrolls on its own, fading out at both edges and slowing to a stop
// under the pointer.
import { store } from '../store'

export function createLogosMarquee(options: { heading?: string; logos: string[]; duration?: number }) {
  const cells = (l: string[]) => [...(l ?? []).map((name, i) => ({ id: `a${i}`, name, copy: false })), ...(l ?? []).map((name, i) => ({ id: `b${i}`, name, copy: true }))]
  const s = store({ heading: options.heading ?? '', cells: cells(options.logos), duration: `${options.duration ?? 30}s` })
  return {
    ...s,
    mount(_el?: HTMLElement) {},
    setHeading: (v: string | undefined) => s.set({ heading: v ?? '' }),
    setLogos: (v: string[]) => s.set({ cells: cells(v) }),
    setDuration: (v: number | undefined) => s.set({ duration: `${v ?? 30}s` }),
    destroy() {},
  }
}
