// A sales leaderboard: reps ranked with their avatars, a bar chart and the total counting up;
// switch the period to re-rank.
import { define } from '../define'

export interface Rep { id: string; name: string; avatar?: string; sales: Record<string, number> }
type Options = { heading?: string; subheading?: string; reps: Rep[]; periods: { id: string; label: string }[]; period?: string; currency?: string; onPeriodChange?: (e: { id: string }) => void }

export function createSalesLeaderboard(options: Options) {
  let memo = { key: '', bars: [] as { label: string; value: number }[] }
  let fmt = { key: '', format: {} as Intl.NumberFormatOptions }
  return define(options, {
    props: ['heading', 'subheading', 'reps', 'periods', 'period', 'currency'],
    defaults: { currency: 'USD' },
    local: { period: '' },
    reveal: 0.15,
    view: (p, l) => {
      const periods = p.periods ?? []
      const per = l.period || p.period || periods[0]?.id || ''
      const money = new Intl.NumberFormat(undefined, { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: 0 })
      if (fmt.key !== (p.currency ?? 'USD')) fmt = { key: p.currency ?? 'USD', format: { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: 0 } }
      const ranked = [...(p.reps ?? [])].sort((a, b) => (b.sales[per] ?? 0) - (a.sales[per] ?? 0))
      const key = `${per}|${ranked.length}`
      if (memo.key !== key) memo = { key, bars: ranked.map((r) => ({ label: r.name.split(' ')[0], value: r.sales[per] ?? 0 })) }
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        tabs: periods,
        periodId: per,
        bars: memo.bars,
        format: fmt.format,
        total: ranked.reduce((a, r) => a + (r.sales[per] ?? 0), 0),
        board: ranked.map((r, i) => ({ id: r.id, rank: i + 1, name: r.name, avatar: r.avatar ?? '', initials: r.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2), amount: money.format(r.sales[per] ?? 0), top: i === 0 })),
      }
    },
    actions: (ctx) => ({
      pick(id: string) { if (id !== ctx.local().period) { ctx.update({ period: id }); ctx.emit('periodChange', { id }) } },
    }),
  })
}
