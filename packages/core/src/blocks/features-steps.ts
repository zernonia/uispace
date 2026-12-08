// How it works: numbered steps joined by a line that draws from one to the next as the section
// scrolls into view, each number popping as the line reaches it.
import { store } from '../store'
import { onVisible } from './reveal'

export interface Step { id: string; title: string; text: string }

export function createFeaturesSteps(options: { title: string; subtitle?: string; items: Step[] }) {
  let stop = () => {}
  const items = (l: Step[]) => (l ?? []).map((st, index) => ({ ...st, index, number: `${index + 1}` }))
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', items: items(options.items), count: (options.items ?? []).length, visible: false })
  return {
    ...s,
    mount(el?: HTMLElement) {
      stop = onVisible(el, () => s.set({ visible: true }), 0.3)
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setItems: (v: Step[]) => s.set({ items: items(v), count: (v ?? []).length }),
    destroy() {
      stop()
    },
  }
}
