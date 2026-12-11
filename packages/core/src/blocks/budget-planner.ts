// A budget planner: two ratio sliders split income into spending and saving, and spending
// into needs and wants; the donut and the amounts follow.
import { define } from '../define'

type Options = { heading?: string; subheading?: string; income: number; save?: number; needs?: number; currency?: string; onChange?: (e: { needs: number; wants: number; savings: number }) => void }

export function createBudgetPlanner(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'income', 'save', 'needs', 'currency'],
    defaults: { save: 20, needs: 62, currency: 'USD' },
    local: { spend: null as number | null, needs: null as number | null },
    reveal: 0.15,
    view: (p, l) => {
      const income = p.income ?? 0
      const spend = l.spend ?? 100 - (p.save ?? 20)
      const needsShare = l.needs ?? p.needs ?? 62
      const spending = (income * spend) / 100
      const needs = Math.round((spending * needsShare) / 100)
      const wants = Math.round(spending - needs)
      const savings = Math.round(income - needs - wants)
      const money = new Intl.NumberFormat(undefined, { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: 0 })
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        spend, needsShare,
        slices: [{ label: 'Needs', value: needs }, { label: 'Wants', value: wants }, { label: 'Savings', value: savings }],
        figures: [
          { id: 'needs', label: 'Needs', value: money.format(needs), share: `${Math.round((needs / (income || 1)) * 100)}%` },
          { id: 'wants', label: 'Wants', value: money.format(wants), share: `${Math.round((wants / (income || 1)) * 100)}%` },
          { id: 'savings', label: 'Savings', value: money.format(savings), share: `${Math.round((savings / (income || 1)) * 100)}%` },
        ],
        income: money.format(income),
        yearly: `${money.format(savings * 12)} saved a year`,
      }
    },
    actions: (ctx) => {
      const emit = () => {
        const v = ctx.local()
        const p = ctx.props()
        const spend = v.spend ?? 100 - (p.save ?? 20)
        const income = p.income ?? 0
        const needs = Math.round(((income * spend) / 100) * ((v.needs ?? p.needs ?? 62) / 100))
        const wants = Math.round((income * spend) / 100 - needs)
        ctx.emit('change', { needs, wants, savings: income - needs - wants })
      }
      return {
        spend(v: number) { if (v !== ctx.local().spend) { ctx.update({ spend: v }); emit() } },
        needs(v: number) { if (v !== ctx.local().needs) { ctx.update({ needs: v }); emit() } },
      }
    },
  })
}
