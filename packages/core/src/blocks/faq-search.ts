// FAQ with a search field: typing filters the questions and marks the words that matched;
// answers open and close with their height easing.
import { store } from '../store'

export interface FaqEntry { id: string; question: string; answer: string; category?: string }

const parts = (text: string, q: string) => {
  if (!q) return [{ id: '0', text, hit: false }]
  const out: { id: string; text: string; hit: boolean }[] = []
  const low = text.toLowerCase()
  let at = 0
  for (let i = low.indexOf(q); i !== -1; i = low.indexOf(q, at)) {
    if (i > at) out.push({ id: `${out.length}`, text: text.slice(at, i), hit: false })
    out.push({ id: `${out.length}`, text: text.slice(i, i + q.length), hit: true })
    at = i + q.length
  }
  if (at < text.length) out.push({ id: `${out.length}`, text: text.slice(at), hit: false })
  return out
}

export function createFaqSearch(options: { title: string; subtitle?: string; items: FaqEntry[]; placeholder?: string }) {
  let items = options.items ?? []
  let query = ''
  const open = new Set<string>()
  let root: HTMLElement | undefined
  const view = () => {
    const q = query.trim().toLowerCase()
    const rows = items.filter((f) => !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q))
    return {
      rows: rows.map((f, index) => ({ id: f.id, index, open: open.has(f.id) || (!!q && rows.length <= 2), question: parts(f.question, q), answer: parts(f.answer, q) })),
      query: query.trim(),
      empty: rows.length === 0,
      count: q ? `${rows.length} ${rows.length === 1 ? 'question matches' : 'questions match'}` : '',
    }
  }
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', placeholder: options.placeholder ?? 'Search questions', ...view() })
  const onInput = (e: Event) => {
    const t = e.target as HTMLInputElement
    if (t.dataset?.slot !== 'faq-search-input') return
    query = t.value
    s.set(view())
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('input', onInput)
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setItems(v: FaqEntry[]) {
      items = v ?? []
      s.set(view())
    },
    setPlaceholder: (v: string | undefined) => s.set({ placeholder: v ?? 'Search questions' }),
    toggle(id: string) {
      if (open.has(id)) open.delete(id)
      else open.add(id)
      s.set(view())
    },
    clear() {
      query = ''
      const input = root?.querySelector<HTMLInputElement>('[data-slot="faq-search-input"]')
      if (input) {
        input.value = ''
        input.focus()
      }
      s.set(view())
    },
    destroy() {
      root?.removeEventListener('input', onInput)
    },
  }
}
