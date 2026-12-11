// A wall of reviews in staggered columns, each with its stars; the first few show and a button
// brings in the rest, which rise into place one after another.
import { store } from '../store'
import { onVisible } from './reveal'

export interface Review { id: string; quote: string; name: string; role: string; rating?: number; /** A portrait. */ avatar?: string }

export function createTestimonialsGrid(options: { title: string; subtitle?: string; items: Review[]; limit?: number }) {
  let items = options.items ?? []
  let limit = options.limit ?? 6
  let all = false
  let stop = () => {}
  const initials = (n: string) => n.split(/\s+/).map((p) => p[0]).slice(0, 2).join('')
  const view = () => {
    const shown = all ? items : items.slice(0, limit)
    return { cards: shown.map((r, i) => { const n = Math.max(0, Math.min(5, Math.round(r.rating ?? 5))); return { ...r, initials: initials(r.name), stars: '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n), rated: `Rated ${n} out of 5`, index: i < limit ? i : i - limit } }), more: !all && items.length > limit, rest: `Show ${Math.max(items.length - limit, 0)} more` }
  }
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', ...view(), visible: false })
  return {
    ...s,
    mount(el?: HTMLElement) {
      stop = onVisible(el, () => s.set({ visible: true }), 0.15)
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setItems(v: Review[]) {
      items = v ?? []
      s.set(view())
    },
    setLimit(v: number | undefined) {
      limit = v ?? 6
      s.set(view())
    },
    showAll() {
      all = true
      s.set(view())
    },
    destroy() {
      stop()
    },
  }
}
