// An invoice: the lines, the totals, a link and a QR code to pay, and Mark paid.
import { define } from '../define'
import type { TableColumn, TableRow } from '../components/data-table'
import type { StatusKind } from '../components/status'
export type { TableColumn, TableRow, StatusKind }

export interface InvoiceLine { id: string; item: string; qty: number; price: number }
type Options = { heading?: string; subheading?: string; number: string; client: string; due: string; lines: InvoiceLine[]; tax?: number; currency?: string; link?: string; onPaid?: (e: { number: string; total: number }) => void }

const COLUMNS: TableColumn[] = [{ key: 'item', label: 'Item' }, { key: 'qty', label: 'Qty', align: 'end' }, { key: 'price', label: 'Price', align: 'end' }, { key: 'amount', label: 'Amount', align: 'end' }]

export function createInvoiceCard(options: Options) {
  let memo = { key: null as unknown, rows: [] as TableRow[] }
  return define(options, {
    props: ['heading', 'subheading', 'number', 'client', 'due', 'lines', 'tax', 'currency', 'link'],
    defaults: { tax: 0.08, currency: 'USD', link: 'https://pay.example.com/inv/1042' },
    local: { paid: false },
    reveal: 0.15,
    view: (p, l) => {
      const money = new Intl.NumberFormat(undefined, { style: 'currency', currency: p.currency ?? 'USD' })
      const lines = p.lines ?? []
      if (memo.key !== lines) memo = { key: lines, rows: lines.map((x) => ({ id: x.id, item: x.item, qty: x.qty, price: money.format(x.price), amount: money.format(x.qty * x.price) })) }
      const sub = lines.reduce((a, x) => a + x.qty * x.price, 0)
      const tax = sub * (p.tax ?? 0)
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        number: p.number ?? '', client: p.client ?? '', due: p.due ?? '', link: p.link ?? '',
        columns: COLUMNS,
        rows: memo.rows,
        totals: [{ id: 'sub', label: 'Subtotal', value: money.format(sub) }, { id: 'tax', label: `Tax (${Math.round((p.tax ?? 0) * 100)}%)`, value: money.format(tax) }, { id: 'total', label: 'Total', value: money.format(sub + tax) }],
        paid: l.paid,
        status: (l.paid ? 'online' : 'degraded') as StatusKind,
        statusLabel: l.paid ? 'Paid' : `Due ${p.due ?? ''}`,
        paidLabel: l.paid ? 'Paid ✓' : 'Mark paid',
      }
    },
    actions: (ctx) => ({
      pay() {
        if (ctx.local().paid) return
        ctx.update({ paid: true })
        const sub = (ctx.props().lines ?? []).reduce((a, x) => a + x.qty * x.price, 0)
        ctx.emit('paid', { number: ctx.props().number, total: sub * (1 + (ctx.props().tax ?? 0)) })
      },
    }),
  })
}
