// FAQ, split: a heading and a line on one side, questions on the other; one answer opens at
// a time with its height easing open.
import { store } from '../store'

export interface Faq { id: string; question: string; answer: string }

export function createFaqSplit(options: { title: string; subtitle?: string; items: Faq[]; open?: string }) {
  let items = options.items ?? []
  let open = options.open ?? items[0]?.id ?? ''
  const rows = () => items.map((f) => ({ ...f, open: f.id === open }))
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', rows: rows() })
  return {
    ...s,
    mount(_el?: HTMLElement) {},
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setItems(v: Faq[]) {
      items = v ?? []
      s.set({ rows: rows() })
    },
    setOpen(v: string | undefined) {
      open = v ?? ''
      s.set({ rows: rows() })
    },
    toggle(id: string) {
      open = open === id ? '' : id
      s.set({ rows: rows() })
    },
    destroy() {},
  }
}
