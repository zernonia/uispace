// A product card: choosing a colour slides the picture to it, sizes are chips, the heart pops
// when saved, and Add to cart turns into a tick.
import { define } from '../define'

export interface ProductColor { name: string; hue: number; /** A photo of the product in this colour. */ image?: string }
type Options = { name: string; price: number; compareAt?: number; currency?: string; colors: ProductColor[]; sizes?: string[]; rating?: number; reviews?: number; badge?: string; onAdd?: (e: { color: string; size: string }) => void }

export function createProductCard(options: Options) {
  let t: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['name', 'price', 'compareAt', 'currency', 'colors', 'sizes', 'rating', 'reviews', 'badge'],
    defaults: { currency: 'USD', sizes: [], badge: '' },
    local: { color: 0, size: '', saved: false, added: false, warn: false },
    view: (p, l) => {
      const money = (n: number) => new Intl.NumberFormat(undefined, { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: 0 }).format(n)
      const colors = p.colors ?? []
      const c = colors[Math.min(l.color, colors.length - 1)]
      return {
        name: p.name ?? '', badge: p.badge ?? '', price: money(p.price ?? 0), was: p.compareAt ? money(p.compareAt) : '',
        off: p.compareAt ? `−${Math.round((1 - p.price / p.compareAt) * 100)}%` : '',
        hue: `${c?.hue ?? 260}`, colorName: c?.name ?? '', shift: `${l.color * -100}%`,
        colorPick: String(l.color), sizePick: l.size || null,
        colors: colors.map((x, i) => ({ ...x, i, v: String(i), id: x.name, hue: `${x.hue}`, on: i === l.color })),
        sizes: (p.sizes ?? []).map((s) => ({ id: s, label: s, on: s === l.size })), hasSizes: (p.sizes ?? []).length > 0,
        rating: p.rating ? `★ ${p.rating.toFixed(1)}` : '', reviews: p.reviews ? `(${p.reviews})` : '',
        saved: l.saved, saveLabel: l.saved ? 'Remove from wishlist' : 'Save to wishlist',
        added: l.added, addLabel: l.added ? 'Added' : l.warn ? 'Pick a size' : 'Add to cart', warn: l.warn,
      }
    },
    actions: (ctx) => ({
      pickColor(i: number | string) { ctx.update({ color: Number(i) }) },
      pickSize(size: string) { ctx.update({ size, warn: false }) },
      save() { ctx.update({ saved: !ctx.local().saved }) },
      add() {
        const p = ctx.props(), l = ctx.local()
        if ((p.sizes ?? []).length && !l.size) { ctx.update({ warn: true }); return }
        ctx.update({ added: true })
        ctx.emit('add', { color: (p.colors ?? [])[l.color]?.name ?? '', size: l.size })
        clearTimeout(t)
        t = setTimeout(() => ctx.update({ added: false }), 1800)
      },
    }),
    mount() { return () => clearTimeout(t) },
  })
}
