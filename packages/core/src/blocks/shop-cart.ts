// Shop and cart: a product card beside the order summary; Add to cart puts the chosen colour
// and size in the cart (or adds one more).
import { define } from '../define'
import type { ProductColor } from '../components/product-card'
import type { OrderLine } from '../components/order-summary'
export type { ProductColor, OrderLine }

type Options = { heading?: string; subheading?: string; name: string; price: number; compareAt?: number; colors: ProductColor[]; sizes?: string[]; rating?: number; reviews?: number; badge?: string; lines?: OrderLine[]; freeOver?: number; onAdd?: (e: { color: string; size: string }) => void; onCheckout?: (e: { total: number }) => void }

export function createShopCart(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'name', 'price', 'compareAt', 'colors', 'sizes', 'rating', 'reviews', 'badge', 'lines', 'freeOver'],
    defaults: { lines: [], freeOver: 150 },
    local: { lines: null as OrderLine[] | null },
    reveal: 0.15,
    view: (p, l) => ({
      heading: p.heading ?? '', subheading: p.subheading ?? '',
      name: p.name ?? '', price: p.price ?? 0, compareAt: p.compareAt, colors: p.colors ?? [], sizes: p.sizes, rating: p.rating, reviews: p.reviews, badge: p.badge,
      lines: l.lines ?? p.lines ?? [],
      freeOver: p.freeOver,
    }),
    actions: (ctx) => ({
      add(color: string, size: string) {
        const p = ctx.props()
        const lines = ctx.local().lines ?? p.lines ?? []
        const id = `${p.name}-${color}-${size}`
        const c = p.colors?.find((x) => x.name === color)
        const next = lines.some((x) => x.id === id)
          ? lines.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x))
          : [...lines, { id, name: p.name, variant: `${color} · ${size}`, price: p.price, qty: 1, hue: c?.hue, image: c?.image }]
        ctx.update({ lines: next })
        ctx.emit('add', { color, size })
      },
      checkout(total: number) { ctx.emit('checkout', { total }) },
    }),
  })
}
