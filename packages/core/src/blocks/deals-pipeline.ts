// Deals: every deal by size and days open on a scatter, the biggest in a table, and an owner
// filter that narrows both.
import { define } from '../define'
import type { ScatterPoint } from '../components/scatter-chart'
import type { TableColumn, TableRow } from '../components/data-table'
import type { SelectOption } from '../components/native-select'
export type { ScatterPoint, TableColumn, TableRow, SelectOption }

export interface Deal { id: string; name: string; owner: string; value: number; days: number; won: boolean }
type Options = { heading?: string; subheading?: string; deals: Deal[]; currency?: string; onFilter?: (e: { owner: string }) => void }

const SERIES = [{ id: 'won', label: 'Won' }, { id: 'open', label: 'Open' }]
const COLUMNS: TableColumn[] = [{ key: 'name', label: 'Deal', sortable: true }, { key: 'owner', label: 'Owner', sortable: true }, { key: 'value', label: 'Value', sortable: true, align: 'end' }, { key: 'days', label: 'Days', sortable: true, align: 'end' }]

export function createDealsPipeline(options: Options) {
  let memo = { key: '', points: [] as ScatterPoint[], rows: [] as TableRow[], options: [] as SelectOption[] }
  return define(options, {
    props: ['heading', 'subheading', 'deals', 'currency'],
    defaults: { currency: 'USD' },
    local: { owner: 'all' },
    reveal: 0.15,
    view: (p, l) => {
      const all = p.deals ?? []
      const key = `${l.owner}|${all.length}`
      const money = new Intl.NumberFormat(undefined, { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: 0 })
      if (memo.key !== key) {
        const deals = l.owner === 'all' ? all : all.filter((d) => d.owner === l.owner)
        memo = {
          key,
          points: deals.map((d) => ({ id: d.id, series: d.won ? 'won' : 'open', x: d.days, y: d.value, label: d.name })),
          rows: [...deals].sort((a, b) => b.value - a.value).slice(0, 5).map((d) => ({ id: d.id, name: d.name, owner: d.owner, value: d.value, days: d.days })),
          options: [{ value: 'all', label: 'Everyone' }, ...[...new Set(all.map((d) => d.owner))].map((o) => ({ value: o, label: o }))],
        }
      }
      const shown = l.owner === 'all' ? all : all.filter((d) => d.owner === l.owner)
      const won = shown.filter((d) => d.won)
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        series: SERIES, columns: COLUMNS,
        points: memo.points, rows: memo.rows, options: memo.options, owner: l.owner,
        figures: [
          { id: 'open', label: 'Open pipeline', value: money.format(shown.filter((d) => !d.won).reduce((a, d) => a + d.value, 0)) },
          { id: 'won', label: 'Won', value: money.format(won.reduce((a, d) => a + d.value, 0)) },
          { id: 'rate', label: 'Win rate', value: `${shown.length ? Math.round((won.length / shown.length) * 100) : 0}%` },
        ],
      }
    },
    actions: (ctx) => ({
      filter(owner: string) { if (owner !== ctx.local().owner) { ctx.update({ owner }); ctx.emit('filter', { owner }) } },
    }),
  })
}
