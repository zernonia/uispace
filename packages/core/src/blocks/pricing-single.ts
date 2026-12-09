// One plan, priced per seat: a monthly or yearly switch, a seat stepper, and a total that rolls to
// its new value, with what is included ticking in.
import { define } from '../define'

type Options = { plan: string; text?: string; monthly: number; yearly: number; currency?: string; features: string[]; minSeats?: number; onChoose?: (e: { seats: number; yearly: boolean; total: number }) => void }

export function createPricingSingle(options: Options) {
  return define(options, {
    props: ['plan', 'text', 'monthly', 'yearly', 'currency', 'features', 'minSeats'],
    defaults: { text: '', currency: 'USD', minSeats: 1 },
    local: { yearly: true, seats: 5 },
    reveal: 0.25,
    view: (p, l) => {
      const money = (n: number) => new Intl.NumberFormat('en', { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n)
      const per = l.yearly ? p.yearly : p.monthly
      const total = per * l.seats
      const save = p.monthly ? Math.round((1 - p.yearly / p.monthly) * 100) : 0
      return {
        plan: p.plan ?? '', text: p.text ?? '', yearly: l.yearly, seats: l.seats, fewest: l.seats <= (p.minSeats ?? 1),
        per: money(per), total: money(total), billed: l.yearly ? `${money(total * 12)} billed yearly` : 'Billed monthly', save: save > 0 ? `Save ${save}%` : '',
        features: (p.features ?? []).map((f, i) => ({ id: f, f, i })),
      }
    },
    actions: (ctx) => ({
      period(yearly: boolean) {
        ctx.update({ yearly })
      },
      seats(by: number) {
        const min = ctx.props().minSeats ?? 1
        ctx.update({ seats: Math.min(500, Math.max(min, ctx.local().seats + by)) })
      },
      choose() {
        const p = ctx.props()
        const l = ctx.local()
        ctx.emit('choose', { seats: l.seats, yearly: l.yearly, total: (l.yearly ? p.yearly : p.monthly) * l.seats })
      },
    }),
  })
}
