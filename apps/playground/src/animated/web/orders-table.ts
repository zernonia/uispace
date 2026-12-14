// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineOrdersTable, type OrdersTableElement } from '@registry/web/orders-table'
import { orderRows } from '../items'

export function mount(root: HTMLElement) {
  defineOrdersTable()

  const el = document.createElement('us-orders-table') as OrdersTableElement
  const apply = () => {
    el.heading = 'Orders'
    el.subheading = 'Search, filter, sort.'
    el.orders = orderRows
  }
  apply()


  root.append(el)
}
