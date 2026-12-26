// A product page: a gallery whose thumbnails slide the main picture, colour and size pickers that
// retint it, a quantity, and Add to bag sending a dot flying to the bag count.
import { animate } from 'animejs'
import { define } from '../define'

export interface ProductInfo { id: string; title: string; text: string }
export interface ProductShade { name: string; hue: number; /** Photos of the product in this colour, one per view (side, top, sole, detail). */ images?: string[] }
type Options = { name: string; price: number; compareAt?: number; currency?: string; description: string; colors: ProductShade[]; sizes: string[]; details?: ProductInfo[]; rating?: number; reviews?: number; onAdd?: (e: { color: string; size: string; qty: number }) => void }
const SHOTS = ['Side', 'Top', 'Sole', 'Detail']

export function createProductDetail(options: Options) {
  let root: HTMLElement | undefined
  let warnTimer: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['name', 'price', 'compareAt', 'currency', 'description', 'colors', 'sizes', 'details', 'rating', 'reviews'],
    defaults: { currency: 'USD', details: [], rating: 0, reviews: 0 },
    local: { shot: 0, color: 0, size: '', qty: 1, bag: 0, warn: false, open: '' },
    reveal: 0.15,
    view: (p, l) => {
      const money = (n: number) => new Intl.NumberFormat('en', { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n)
      const colors = p.colors ?? []
      const hue = colors[l.color]?.hue ?? 250
      return {
        name: p.name ?? '', description: p.description ?? '', price: money(p.price ?? 0), compare: p.compareAt ? money(p.compareAt) : '', hue,
        rating: p.rating ? `${p.rating.toFixed(1)} · ${p.reviews} reviews` : '', stars: `${((p.rating ?? 0) / 5) * 100}%`,
        shift: `${l.shot * -100}%`, colorName: colors[l.color]?.name ?? '', qty: l.qty, fewest: l.qty <= 1, bag: l.bag, hasBag: l.bag > 0, warn: l.warn,
        shots: SHOTS.map((s, i) => ({ id: s, s, i, on: i === l.shot, label: `${s} view`, image: colors[l.color]?.images?.[i] ?? '' })),
        colorPick: String(l.color), sizePick: l.size || null,
        colors: colors.map((c, i) => ({ ...c, i, v: String(i), on: i === l.color, label: c.name })),
        sizes: (p.sizes ?? []).map((s) => ({ id: s, s, on: s === l.size })),
        details: (p.details ?? []).map((d) => ({ ...d, open: d.id === l.open })),
      }
    },
    actions: (ctx) => ({
      shot(i: number) { ctx.update({ shot: i }) },
      color(i: number | string) { ctx.update({ color: Number(i) }) },
      size(s: string) { ctx.update({ size: s, warn: false }) },
      qty(by: number) { ctx.update({ qty: Math.max(1, Math.min(9, ctx.local().qty + by)) }) },
      detail(id: string) { ctx.update({ open: ctx.local().open === id ? '' : id }) },
      add() {
        const l = ctx.local()
        if (!l.size) {
          clearTimeout(warnTimer)
          ctx.update({ warn: true })
          warnTimer = setTimeout(() => ctx.update({ warn: false }), 1200)
          return
        }
        ctx.emit('add', { color: ctx.props().colors?.[l.color]?.name ?? '', size: l.size, qty: l.qty })
        // A dot flies from the button to the bag, then the count goes up.
        const from = root?.querySelector<HTMLElement>('[data-slot="product-detail-add"]')
        const to = root?.querySelector<HTMLElement>('[data-slot="product-detail-bag"]')
        const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
        if (!from || !to || reduced) { ctx.update({ bag: l.bag + l.qty }); return }
        const a = from.getBoundingClientRect()
        const b = to.getBoundingClientRect()
        const dot = document.createElement('span')
        dot.setAttribute('data-slot', 'product-detail-dot')
        dot.setAttribute('data-us', '')
        dot.style.left = `${a.left + a.width / 2 - 8}px`
        dot.style.top = `${a.top + a.height / 2 - 8}px`
        document.body.append(dot)
        const dx = b.left + b.width / 2 - (a.left + a.width / 2)
        const dy = b.top + b.height / 2 - (a.top + a.height / 2)
        animate(dot, { translateX: [0, dx], translateY: [{ to: Math.min(dy, 0) - 80, duration: 320, ease: 'outQuad' }, { to: dy, duration: 380, ease: 'inQuad' }], scale: [1, 0.5], duration: 700, onComplete: () => { dot.remove(); ctx.update({ bag: ctx.local().bag + l.qty }) } })
      },
    }),
    mount(el) {
      root = el
      return () => clearTimeout(warnTimer)
    },
  })
}
