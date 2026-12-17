// Billing settings: the current plan with a way to switch (the choice slides a highlight across
// the plans), the card on file, and past invoices to download.
import { define } from '../define'

export interface BillingPlan { id: string; name: string; price: number; text?: string }
export interface Invoice { id: string; date: string; amount: number; status: 'paid' | 'due' }
type Options = { plans: BillingPlan[]; plan: string; card?: { brand: string; last4: string; expires: string }; invoices: Invoice[]; renews?: string; currency?: string; onChangePlan?: (e: { id: string }) => void; onDownload?: (e: { id: string }) => void }

export function createSettingsBilling(options: Options) {
  return define(options, {
    props: ['plans', 'plan', 'card', 'invoices', 'renews', 'currency'],
    defaults: { renews: '', currency: 'USD' },
    local: { picked: '', changing: false, current: '' },
    reveal: 0.15,
    view: (p, l) => {
      const money = (n: number) => new Intl.NumberFormat('en', { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n)
      const current = l.current || p.plan
      const plans = p.plans ?? []
      const cur = plans.find((x) => x.id === current) ?? plans[0]
      const picked = l.picked || current
      const at = Math.max(0, plans.findIndex((x) => x.id === picked))
      return {
        name: cur?.name ?? '', price: cur ? money(cur.price) : '', renews: p.renews ?? '', changing: l.changing, at, count: plans.length,
        planPick: picked ?? null,
        plans: plans.map((x, i) => ({ ...x, i, money: money(x.price), on: x.id === picked, current: x.id === current, text: x.text ?? '' })),
        same: picked === current,
        card: p.card ? [{ id: 'card', ...p.card, brandId: p.card.brand.toLowerCase() }] : [],
        invoices: (p.invoices ?? []).map((v, i) => ({ ...v, i, money: money(v.amount), due: v.status === 'due', word: v.status === 'due' ? 'Due' : 'Paid', label: `Download invoice for ${v.date}` })),
      }
    },
    actions: (ctx) => ({
      change() {
        ctx.update({ changing: !ctx.local().changing, picked: '' })
      },
      pick(id: string) {
        ctx.update({ picked: id })
      },
      confirm() {
        const id = ctx.local().picked
        if (!id) return
        ctx.update({ current: id, changing: false, picked: '' })
        ctx.emit('changePlan', { id })
      },
      download(id: string) {
        ctx.emit('download', { id })
      },
    }),
  })
}
