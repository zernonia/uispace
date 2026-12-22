// Logos in a strip that scrolls on its own, fading out at both edges and slowing to a stop
// under the pointer.
import { store } from '../store'
import { logoView, type Logo } from './logo-mark'
export type { Logo }

export function createLogosMarquee(options: { heading?: string; logos: Logo[]; duration?: number }) {
  const cells = (l: Logo[]) => [...(l ?? []).map((x, i) => ({ id: `a${i}`, ...logoView(x), copy: false })), ...(l ?? []).map((x, i) => ({ id: `b${i}`, ...logoView(x), copy: true }))]
  const s = store({ heading: options.heading ?? '', cells: cells(options.logos), duration: `${options.duration ?? 30}s` })
  return {
    ...s,
    mount(_el?: HTMLElement) {},
    setHeading: (v: string | undefined) => s.set({ heading: v ?? '' }),
    setLogos: (v: Logo[]) => s.set({ cells: cells(v) }),
    setDuration: (v: number | undefined) => s.set({ duration: `${v ?? 30}s` }),
    destroy() {},
  }
}
