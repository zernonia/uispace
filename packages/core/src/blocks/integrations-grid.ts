// Integrations: a searchable grid of apps filtered by category; each card's Connect button
// turns into a ticked "Connected" with a little pop.
import { store } from '../store'
import { onVisible } from './reveal'

export interface Integration { id: string; name: string; category: string; text: string; connected?: boolean; hue?: number }
type Options = { title: string; subtitle?: string; items: Integration[]; onConnect?: (e: { id: string; connected: boolean }) => void }

export function createIntegrationsGrid(options: Options) {
  let opts = options
  let items = options.items ?? []
  let category = ''
  let query = ''
  let root: HTMLElement | undefined
  let stop = () => {}
  const on = new Set(items.filter((i) => i.connected).map((i) => i.id))
  const view = () => {
    const q = query.trim().toLowerCase()
    const cards = items.filter((i) => (!category || i.category === category) && (!q || `${i.name} ${i.text} ${i.category}`.toLowerCase().includes(q)))
    return {
      chips: [{ id: '', label: 'All', on: !category }, ...[...new Set(items.map((i) => i.category))].map((c) => ({ id: c, label: c, on: c === category }))],
      cards: cards.map((i, index) => ({ ...i, index, initial: i.name[0] ?? '', hue: `${i.hue ?? (index * 53 + 200) % 360}`, connected: on.has(i.id), action: on.has(i.id) ? `Disconnect ${i.name}` : `Connect ${i.name}` })),
      empty: cards.length === 0,
      query: query.trim(),
    }
  }
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', ...view(), visible: false })
  const onInput = (e: Event) => {
    const t = e.target as HTMLInputElement
    if (t.dataset?.slot !== 'integrations-grid-search') return
    query = t.value
    s.set(view())
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('input', onInput)
      stop = onVisible(el, () => s.set({ visible: true }), 0.15)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setItems(v: Integration[]) {
      items = v ?? []
      on.clear()
      items.filter((i) => i.connected).forEach((i) => on.add(i.id))
      s.set(view())
    },
    filter(c: string) {
      category = c
      s.set(view())
    },
    toggle(id: string) {
      const connected = !on.has(id)
      if (connected) on.add(id)
      else on.delete(id)
      s.set(view())
      opts.onConnect?.({ id, connected })
    },
    destroy() {
      stop()
      root?.removeEventListener('input', onInput)
    },
  }
}
