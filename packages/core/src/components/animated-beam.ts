// Animated beam: sources on the left, a hub in the middle and targets on the right, joined by
// curved paths that pulses of light run along, for "how it connects" diagrams. The paths are
// measured from where the nodes actually are, so any layout or size works.
import { store } from '../store'

export interface BeamNode { id: string; label: string; icon?: string }
export interface BeamPath { id: string; d: string; delay: string; reverse: boolean }

export function createAnimatedBeam(options: { from: BeamNode[]; to: BeamNode[]; hub?: string }) {
  let from = options.from ?? []
  let to = options.to ?? []
  let root: HTMLElement | undefined
  let observer: ResizeObserver | undefined
  const s = store({ from, to, hub: options.hub ?? 'uiverse', paths: [] as BeamPath[], width: 0, height: 0 })
  const measure = () => {
    if (!root) return
    const box = root.getBoundingClientRect()
    const hub = root.querySelector('[data-slot="animated-beam-hub"]')?.getBoundingClientRect()
    if (!hub || !box.width) return
    const center = (r: DOMRect) => ({ x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 })
    const h = center(hub)
    const curve = (a: { x: number; y: number }, b: { x: number; y: number }) => `M${a.x},${a.y} C${(a.x + b.x) / 2},${a.y} ${(a.x + b.x) / 2},${b.y} ${b.x},${b.y}`
    const node = (side: string, id: string) => root!.querySelector(`[data-slot="animated-beam-node"][data-side="${side}"][data-id="${CSS.escape(id)}"]`)?.getBoundingClientRect()
    const paths: BeamPath[] = []
    from.forEach((n, i) => {
      const r = node('from', n.id)
      if (r) paths.push({ id: `from-${n.id}`, d: curve(center(r), h), delay: `${i * 0.45}s`, reverse: false })
    })
    to.forEach((n, i) => {
      const r = node('to', n.id)
      if (r) paths.push({ id: `to-${n.id}`, d: curve(h, center(r)), delay: `${0.8 + i * 0.45}s`, reverse: false })
    })
    s.set({ paths, width: Math.round(box.width), height: Math.round(box.height) })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      observer = new ResizeObserver(() => measure())
      observer.observe(el)
      requestAnimationFrame(measure)
    },
    setFrom(next: BeamNode[]) {
      from = next ?? []
      s.set({ from })
      requestAnimationFrame(measure)
    },
    setTo(next: BeamNode[]) {
      to = next ?? []
      s.set({ to })
      requestAnimationFrame(measure)
    },
    setHub(next: string | undefined) {
      s.set({ hub: next ?? 'uiverse' })
    },
    destroy() {
      observer?.disconnect()
    },
  }
}
