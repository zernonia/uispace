// An order summary: quantities step up and down with the totals following, a line can be
// removed, a promo code takes its discount off, and shipping turns free past a threshold.
import { define } from '../define'

export interface OrderLine { id: string; name: string; variant?: string; price: number; qty: number; hue?: number; /** A product photo. */ image?: string }
type Options = { lines: OrderLine[]; currency?: string; freeOver?: number; shipping?: number; codes?: Record<string, number>; onCheckout?: (e: { total: number }) => void }

export function createOrderSummary(options: Options) {
  return define(options, {
    props: ['lines', 'currency', 'freeOver', 'shipping', 'codes'],
    defaults: { currency: 'USD', freeOver: 100, shipping: 8, codes: { SPRING: 0.1 } },
    local: { qty: {} as Record<string, number>, removed: [] as string[], code: '', applied: '', bad: false },
    view: (p, l) => {
      const money = (n: number) => new Intl.NumberFormat(undefined, { style: 'currency', currency: p.currency ?? 'USD' }).format(n)
      const lines = (p.lines ?? []).filter((x) => !l.removed.includes(x.id)).map((x, i) => {
        const qty = l.qty[x.id] ?? x.qty
        return { ...x, i, qty, variant: x.variant ?? '', hue: `${x.hue ?? (i * 70 + 200) % 360}`, each: money(x.price), total: money(x.price * qty), initial: x.name[0], one: qty <= 1 }
      })
      const sub = lines.reduce((a, x) => a + x.price * x.qty, 0)
      const rate = l.applied ? (p.codes ?? {})[l.applied] ?? 0 : 0
      const discount = sub * rate
      const free = sub - discount >= (p.freeOver ?? 100)
      const ship = lines.length && !free ? p.shipping ?? 8 : 0
      const total = sub - discount + ship
      return {
        lines, empty: lines.length === 0, count: `${lines.reduce((a, x) => a + x.qty, 0)} items`,
        subtotal: money(sub), discount: rate ? `−${money(discount)}` : '', code: l.applied, hasDiscount: !!rate,
        shipping: ship ? money(ship) : 'Free', nudge: !free && lines.length ? `Add ${money((p.freeOver ?? 100) - (sub - discount))} for free shipping` : '',
        freePct: `${Math.min(100, ((sub - discount) / (p.freeOver ?? 100)) * 100)}%`,
        total: money(total), bad: l.bad, totalValue: total,
      }
    },
    actions: (ctx) => {
      const qtyOf = (id: string) => ctx.local().qty[id] ?? (ctx.props().lines ?? []).find((x) => x.id === id)?.qty ?? 1
      return {
        inc(id: string) { ctx.update({ qty: { ...ctx.local().qty, [id]: Math.min(99, qtyOf(id) + 1) } }) },
        dec(id: string) { ctx.update({ qty: { ...ctx.local().qty, [id]: Math.max(1, qtyOf(id) - 1) } }) },
        remove(id: string) { ctx.update({ removed: [...ctx.local().removed, id] }) },
        type(code: string) { ctx.update({ code, bad: false }) },
        apply() {
          const code = ctx.local().code.trim().toUpperCase()
          const ok = !!code && code in (ctx.props().codes ?? {})
          ctx.update({ applied: ok ? code : ctx.local().applied, bad: !ok && !!code })
        },
        clearCode() { ctx.update({ applied: '' }) },
        checkout() {
          const sub = (ctx.props().lines ?? []).filter((x) => !ctx.local().removed.includes(x.id)).reduce((a, x) => a + x.price * qtyOf(x.id), 0)
          ctx.emit('checkout', { total: Math.round(sub * 100) / 100 })
        },
      }
    },
    mount(el, _ctx, actions) {
      const input = el?.querySelector<HTMLInputElement>('[data-slot=order-summary-code]')
      const on = () => actions.type(input!.value)
      const key = (e: KeyboardEvent) => { if (e.key === 'Enter') { e.preventDefault(); actions.apply() } }
      input?.addEventListener('input', on)
      input?.addEventListener('keydown', key)
      return () => { input?.removeEventListener('input', on); input?.removeEventListener('keydown', key) }
    },
  })
}
