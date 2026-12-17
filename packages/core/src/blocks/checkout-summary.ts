// Checkout on one screen: delivery choices beside the order, with the total rolling to include the
// chosen delivery, then Place order turns into a drawn tick and an order number.
import { define } from '../define'

export interface CheckoutLine { id: string; name: string; variant?: string; price: number; qty: number; hue?: number; /** A product photo. */ image?: string }
export interface Delivery { id: string; label: string; days: string; price: number }
type Options = { lines: CheckoutLine[]; deliveries: Delivery[]; currency?: string; tax?: number; onPlace?: (e: { total: number; delivery: string }) => void }

export function createCheckoutSummary(options: Options) {
  let timer: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['lines', 'deliveries', 'currency', 'tax'],
    defaults: { currency: 'USD', tax: 0.08 },
    local: { delivery: '', phase: 'idle' as 'idle' | 'busy' | 'done' },
    reveal: 0.15,
    view: (p, l) => {
      const money = (n: number) => new Intl.NumberFormat('en', { style: 'currency', currency: p.currency ?? 'USD' }).format(n)
      const deliveries = p.deliveries ?? []
      const d = deliveries.find((x) => x.id === l.delivery) ?? deliveries[0]
      const sub = (p.lines ?? []).reduce((s, x) => s + x.price * x.qty, 0)
      const ship = d?.price ?? 0
      const tax = Math.round(sub * (p.tax ?? 0) * 100) / 100
      const total = sub + ship + tax
      return {
        busy: l.phase === 'busy', done: l.phase === 'done', idle: l.phase === 'idle',
        lines: (p.lines ?? []).map((x, i) => ({ ...x, i, variant: x.variant ?? '', hue: x.hue ?? (i * 70 + 200) % 360, mark: x.name.slice(0, 1), money: money(x.price * x.qty), qtyLabel: `× ${x.qty}` })),
        deliveryPick: d?.id ?? null,
        deliveries: deliveries.map((x) => ({ ...x, on: x.id === d?.id, money: x.price ? money(x.price) : 'Free' })),
        sub: money(sub), ship: ship ? money(ship) : 'Free', tax: money(tax), total: money(total), when: d?.days ?? '',
        order: `#UV-${String(Math.round(total * 37) % 100000).padStart(5, '0')}`,
        button: l.phase === 'busy' ? 'Placing order…' : `Place order · ${money(total)}`,
      }
    },
    actions: (ctx) => ({
      delivery(id: string) {
        if (ctx.local().phase === 'idle') ctx.update({ delivery: id })
      },
      place() {
        if (ctx.local().phase !== 'idle') return
        ctx.update({ phase: 'busy' })
        timer = setTimeout(() => {
          const p = ctx.props()
          const deliveries = p.deliveries ?? []
          const d = deliveries.find((x) => x.id === ctx.local().delivery) ?? deliveries[0]
          const sub = (p.lines ?? []).reduce((s, x) => s + x.price * x.qty, 0)
          const total = Math.round((sub + (d?.price ?? 0) + sub * (p.tax ?? 0)) * 100) / 100
          ctx.update({ phase: 'done' })
          ctx.emit('place', { total, delivery: d?.id ?? '' })
        }, 1100)
      },
      reset() {
        ctx.update({ phase: 'idle' })
      },
    }),
    mount: () => () => clearTimeout(timer),
  })
}
