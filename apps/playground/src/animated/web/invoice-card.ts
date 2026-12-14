// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineInvoiceCard, type InvoiceCardElement } from '@registry/web/invoice-card'
import { log } from '../../components/web/log'
import { invoiceLines } from '../items'

export function mount(root: HTMLElement) {
  defineInvoiceCard()

  const el = document.createElement('us-invoice-card') as InvoiceCardElement
  const apply = () => {
    el.heading = 'Invoice'
    el.subheading = ''
    el.number = 'INV-1042'
    el.client = 'Northwind Ltd'
    el.due = 'Jan 15'
    el.lines = invoiceLines
  }
  apply()

  el.addEventListener('paid', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Paid ${e.number}`)
  })
  root.append(el)
}
