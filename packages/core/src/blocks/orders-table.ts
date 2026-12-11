// Orders: a table you can sort, a status filter and a search that narrow it, and counts per
// status above.
import { define } from '../define'
import type { TableColumn, TableRow } from '../components/data-table'
import type { SelectOption } from '../components/native-select'
export type { TableColumn, TableRow, SelectOption }

export interface OrderRow { id: string; customer: string; total: number; status: string; date: string }
type Options = { heading?: string; subheading?: string; orders: OrderRow[]; currency?: string }

const COLUMNS: TableColumn[] = [{ key: 'id', label: 'Order', sortable: true }, { key: 'customer', label: 'Customer', sortable: true }, { key: 'date', label: 'Date', sortable: true }, { key: 'status', label: 'Status', sortable: true }, { key: 'total', label: 'Total', sortable: true, align: 'end' }]

export function createOrdersTable(options: Options) {
  let memo = { key: '', rows: [] as TableRow[] }
  return define(options, {
    props: ['heading', 'subheading', 'orders', 'currency'],
    defaults: { currency: 'USD' },
    local: { status: 'all', q: '' },
    reveal: 0.15,
    view: (p, l) => {
      const all = p.orders ?? []
      const statuses = [...new Set(all.map((o) => o.status))]
      const key = `${l.status}|${l.q}|${all.length}`
      const money = new Intl.NumberFormat(undefined, { style: 'currency', currency: p.currency ?? 'USD' })
      if (memo.key !== key) {
        const q = l.q.trim().toLowerCase()
        memo = { key, rows: all.filter((o) => (l.status === 'all' || o.status === l.status) && (!q || `${o.id} ${o.customer}`.toLowerCase().includes(q))).map((o) => ({ id: o.id, customer: o.customer, date: o.date, status: o.status, total: money.format(o.total) })) }
      }
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        columns: COLUMNS,
        rows: memo.rows,
        status: l.status,
        options: [{ value: 'all', label: 'All statuses' }, ...statuses.map((s) => ({ value: s, label: s }))],
        counts: statuses.map((s) => ({ id: s, label: s, n: all.filter((o) => o.status === s).length, on: s === l.status })),
        shown: `${memo.rows.length} of ${all.length} orders`,
        empty: !memo.rows.length,
      }
    },
    actions: (ctx) => ({
      status(status: string) { if (status !== ctx.local().status) ctx.update({ status }) },
      search(q: string) { if (q !== ctx.local().q) ctx.update({ q }) },
    }),
  })
}
