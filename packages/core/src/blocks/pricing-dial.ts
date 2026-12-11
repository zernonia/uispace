// Pricing on a dial: turn it to set the seats, flip monthly or yearly, and the price counts to
// the new total.
import { define } from '../define'
import type { ToggleOption } from '../components/toggle-group'
export type { ToggleOption }

type Options = { heading?: string; subheading?: string; perSeat: number; maxSeats?: number; discount?: number; currency?: string; onChange?: (e: { seats: number; yearly: boolean; total: number }) => void }

const YEARLY = ['yearly']
const MONTHLY = ['monthly']

export function createPricingDial(options: Options) {
  let fmt = { key: '', format: {} as Intl.NumberFormatOptions }
  return define(options, {
    props: ['heading', 'subheading', 'perSeat', 'maxSeats', 'discount', 'currency'],
    defaults: { maxSeats: 50, discount: 20, currency: 'USD' },
    local: { angle: 72, yearly: false },
    reveal: 0.15,
    view: (p, l) => {
      const max = p.maxSeats ?? 50
      const seats = Math.max(1, Math.round((l.angle / 360) * max))
      const per = (p.perSeat ?? 0) * (l.yearly ? 1 - (p.discount ?? 0) / 100 : 1)
      const total = Math.round(seats * per)
      const money = new Intl.NumberFormat(undefined, { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: 0 })
      if (fmt.key !== (p.currency ?? 'USD')) fmt = { key: p.currency ?? 'USD', format: { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: 0 } }
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        angle: l.angle,
        seats,
        seatText: `${seats} ${seats === 1 ? 'seat' : 'seats'}`,
        total,
        format: fmt.format,
        per: `${money.format(per)} per seat a month${l.yearly ? ', billed yearly' : ''}`,
        billing: [{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: `Yearly −${p.discount ?? 0}%` }] as ToggleOption[],
        billingValue: l.yearly ? YEARLY : MONTHLY,
        saving: l.yearly ? `You save ${money.format(seats * (p.perSeat ?? 0) * ((p.discount ?? 0) / 100) * 12)} a year` : 'Switch to yearly to save',
      }
    },
    actions: (ctx) => {
      const emit = () => {
        const v = ctx.local()
        const p = ctx.props()
        const seats = Math.max(1, Math.round((v.angle / 360) * (p.maxSeats ?? 50)))
        ctx.emit('change', { seats, yearly: v.yearly, total: Math.round(seats * (p.perSeat ?? 0) * (v.yearly ? 1 - (p.discount ?? 0) / 100 : 1)) })
      }
      return {
        dial(angle: number) { if (angle !== ctx.local().angle) { ctx.update({ angle }); emit() } },
        billing(v: string[]) { const yearly = v[0] === 'yearly'; if (v[0] && yearly !== ctx.local().yearly) { ctx.update({ yearly }); emit() } },
      }
    },
  })
}
