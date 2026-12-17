// A shop grid: category chips and a sort, cards that lift with a quick-add button sliding up, and a
// heart to save. Sorting and filtering let the cards settle into place.
import { define } from '../define'

export interface ShopItem { id: string; name: string; price: number; category: string; hue: number; badge?: string; rating?: number; /** A product photo. */ image?: string }
type Options = { heading: string; subheading?: string; items: ShopItem[]; currency?: string; onAdd?: (e: { id: string }) => void }
type Sort = 'featured' | 'low' | 'high'

export function createProductGrid(options: Options) {
  const timers = new Map<string, ReturnType<typeof setTimeout>>()
  return define(options, {
    props: ['heading', 'subheading', 'items', 'currency'],
    defaults: { subheading: '', currency: 'USD' },
    local: { cat: '', sort: 'featured' as Sort, saved: [] as string[], added: [] as string[] },
    reveal: 0.15,
    view: (p, l) => {
      const money = (n: number) => new Intl.NumberFormat('en', { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n)
      const all = p.items ?? []
      const cats = [...new Set(all.map((x) => x.category))]
      let items = all.filter((x) => !l.cat || x.category === l.cat)
      if (l.sort !== 'featured') items = items.slice().sort((a, b) => (l.sort === 'low' ? a.price - b.price : b.price - a.price))
      const sort = (id: Sort, label: string) => ({ id, label, on: l.sort === id })
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        cats: [{ id: '', label: 'All', on: !l.cat }, ...cats.map((c) => ({ id: c, label: c, on: l.cat === c }))],
        sortPick: l.sort, catPick: l.cat || '',
        sorts: [sort('featured', 'Featured'), sort('low', 'Price ↑'), sort('high', 'Price ↓')],
        count: `${items.length} products`,
        items: items.map((x, i) => ({ ...x, key: `${l.cat}:${l.sort}:${x.id}`, i, money: money(x.price), badge: x.badge ?? '', saved: l.saved.includes(x.id), added: l.added.includes(x.id),
          stars: x.rating ? `★ ${x.rating.toFixed(1)}` : '', saveLabel: `${l.saved.includes(x.id) ? 'Remove' : 'Save'} ${x.name}`, addLabel: l.added.includes(x.id) ? 'Added' : 'Quick add' })),
      }
    },
    actions: (ctx) => ({
      cat(id: string) { ctx.update({ cat: id }) },
      sort(id: Sort) { ctx.update({ sort: id }) },
      save(id: string) {
        const s = ctx.local().saved
        ctx.update({ saved: s.includes(id) ? s.filter((x) => x !== id) : [...s, id] })
      },
      add(id: string) {
        ctx.update({ added: [...ctx.local().added, id] })
        ctx.emit('add', { id })
        clearTimeout(timers.get(id))
        timers.set(id, setTimeout(() => ctx.update({ added: ctx.local().added.filter((x) => x !== id) }), 1600))
      },
    }),
    mount: () => () => timers.forEach((t) => clearTimeout(t)),
  })
}
