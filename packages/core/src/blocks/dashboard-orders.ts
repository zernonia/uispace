// Recent orders: status tabs with counts, sortable totals and dates, and a row that opens in
// place to show what was bought.
import { define } from '../define'

export type OrderStatus = 'paid' | 'pending' | 'refunded' | 'failed'
export interface Order { id: string; customer: string; email: string; total: number; status: OrderStatus; date: string; items: string[] }
type Options = { heading?: string; orders: Order[]; currency?: string; onRefund?: (e: { id: string }) => void }
const WORD: Record<OrderStatus, string> = { paid: 'Paid', pending: 'Pending', refunded: 'Refunded', failed: 'Failed' }

export function createDashboardOrders(options: Options) {
  return define(options, {
    props: ['heading', 'orders', 'currency'],
    defaults: { heading: 'Orders', currency: 'USD' },
    local: { status: '' as '' | OrderStatus, sort: 'date' as 'date' | 'total', desc: true, open: '', refunded: [] as string[] },
    reveal: 0.15,
    view: (p, l) => {
      const money = new Intl.NumberFormat('en', { style: 'currency', currency: p.currency ?? 'USD' })
      const all = (p.orders ?? []).map((o) => (l.refunded.includes(o.id) ? { ...o, status: 'refunded' as OrderStatus } : o))
      const rows = all.filter((o) => !l.status || o.status === l.status).slice().sort((a, b) => {
        const d = l.sort === 'total' ? a.total - b.total : a.date.localeCompare(b.date)
        return l.desc ? -d : d
      })
      const tab = (id: '' | OrderStatus, label: string) => ({ id, label, n: id ? all.filter((o) => o.status === id).length : all.length, on: l.status === id })
      type Sort = 'ascending' | 'descending' | 'none'
      const dir = (by: 'date' | 'total'): Sort => (l.sort === by ? (l.desc ? 'descending' : 'ascending') : 'none')
      return {
        heading: p.heading ?? '',
        statusPick: l.status,
        tabs: [tab('', 'All'), tab('paid', 'Paid'), tab('pending', 'Pending'), tab('refunded', 'Refunded'), tab('failed', 'Failed')],
        sortDate: dir('date'),
        sortTotal: dir('total'),
        rows: rows.map((o, i) => ({ ...o, i, open: l.open === o.id, word: WORD[o.status], money: money.format(o.total), initials: o.customer.split(/\s+/).map((w) => w[0]).join('').slice(0, 2),
          canRefund: o.status === 'paid', count: `${o.items.length} item${o.items.length === 1 ? '' : 's'}`, list: o.items.map((t, j) => ({ id: `${o.id}${j}`, t })) })),
        empty: !rows.length,
      }
    },
    actions: (ctx) => ({
      status(id: '' | OrderStatus) {
        ctx.update({ status: id })
      },
      sort(by: 'date' | 'total') {
        const l = ctx.local()
        ctx.update(l.sort === by ? { desc: !l.desc } : { sort: by, desc: true })
      },
      toggle(id: string) {
        ctx.update({ open: ctx.local().open === id ? '' : id })
      },
      refund(id: string) {
        ctx.update({ refunded: [...ctx.local().refunded, id] })
        ctx.emit('refund', { id })
      },
    }),
  })
}
