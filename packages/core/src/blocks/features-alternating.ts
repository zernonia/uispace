// Features in alternating rows: words on one side, a small chart on the other, swapping sides
// row by row. Each row slides in from its own side as it scrolls into view.
import { store } from '../store'

export interface FeatureRow { id: string; eyebrow?: string; title: string; text: string; points?: string[]; bars?: number[]; /** A picture in place of the chart. */ image?: string; alt?: string }

export function createFeaturesAlternating(options: { heading?: string; items: FeatureRow[] }) {
  let items = options.items ?? []
  const seen = new Set<string>()
  let io: IntersectionObserver | undefined
  let root: HTMLElement | undefined
  const view = () => items.map((r, index) => {
    const bars = r.bars ?? [40, 65, 50, 80, 72, 95]
    const max = Math.max(...bars, 1)
    return { ...r, eyebrow: r.eyebrow ?? '', image: r.image ?? '', alt: r.alt ?? '', index, flip: index % 2 === 1, visible: seen.has(r.id), points: (r.points ?? []).map((p, i) => ({ id: `${i}`, text: p })), bars: bars.map((v, i) => ({ id: `${i}`, h: `${Math.round((v / max) * 100)}%`, i })) }
  })
  const s = store({ heading: options.heading ?? '', rows: view() })
  const observe = () => {
    io?.disconnect()
    if (!root) return
    const rows = root.querySelectorAll<HTMLElement>('[data-slot="features-alternating-row"]')
    if (typeof IntersectionObserver === 'undefined') {
      items.forEach((r) => seen.add(r.id))
      return s.set({ rows: view() })
    }
    io = new IntersectionObserver((entries) => {
      let changed = false
      for (const e of entries) {
        const id = (e.target as HTMLElement).dataset.id
        if (e.isIntersecting && id && !seen.has(id)) {
          seen.add(id)
          changed = true
        }
      }
      if (changed) s.set({ rows: view() })
    }, { threshold: 0.25 })
    rows.forEach((r) => io!.observe(r))
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      requestAnimationFrame(observe)
    },
    setHeading: (v: string | undefined) => s.set({ heading: v ?? '' }),
    setItems(v: FeatureRow[]) {
      items = v ?? []
      s.set({ rows: view() })
      requestAnimationFrame(observe)
    },
    destroy() {
      io?.disconnect()
    },
  }
}
