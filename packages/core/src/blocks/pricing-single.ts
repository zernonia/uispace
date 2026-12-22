// One plan, priced per seat: a monthly or yearly switch, a seat stepper, and a total that rolls to
// its new value, with what is included ticking in.
import { define } from '../define'

type Options = { plan: string; text?: string; monthly: number; yearly: number; currency?: string; features: string[]; minSeats?: number; unit?: string; cta?: string; onChoose?: (e: { seats: number; yearly: boolean; total: number }) => void }

// Until someone presses + or −: five seats, or one of anything else.
const count = (p: Partial<Options>, l: { seats: number }) => l.seats || Math.max(p.minSeats ?? 1, (p.unit ?? 'seat') === 'seat' ? 5 : 1)

export function createPricingSingle(options: Options) {
  return define(options, {
    props: ['plan', 'text', 'monthly', 'yearly', 'currency', 'features', 'minSeats', 'unit', 'cta'],
    defaults: { text: '', currency: 'USD', minSeats: 1, unit: 'seat', cta: 'Start free trial' },
    local: { yearly: true, seats: 0 },
    reveal: 0.25,
    view: (p, local) => {
      const l = { ...local, seats: count(p, local) }
      const unit = p.unit ?? 'seat'
      const money = (n: number) => new Intl.NumberFormat('en', { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n)
      const per = l.yearly ? p.yearly : p.monthly
      const total = per * l.seats
      const save = p.monthly ? Math.round((1 - p.yearly / p.monthly) * 100) : 0
      return {
        plan: p.plan ?? '', text: p.text ?? '', cta: p.cta ?? '', perUnit: `per ${unit} / month`, unitLabel: `${unit[0]?.toUpperCase() ?? ''}${unit.slice(1)}s`, fewer: `Fewer ${unit}s`, more: `More ${unit}s`, yearly: l.yearly, seats: l.seats, fewest: l.seats <= (p.minSeats ?? 1),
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
        ctx.update({ seats: Math.min(500, Math.max(min, count(ctx.props(), ctx.local()) + by)) })
      },
      choose() {
        const p = ctx.props()
        const l = { ...ctx.local(), seats: count(p, ctx.local()) }
        ctx.emit('choose', { seats: l.seats, yearly: l.yearly, total: (l.yearly ? p.yearly : p.monthly) * l.seats })
      },
    }),
  })
}
