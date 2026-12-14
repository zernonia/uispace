// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDashboardOrders, type DashboardOrdersElement } from '@registry/web/dashboard-orders'
import { log } from '../../components/web/log'
import { orders } from '../items'

export function mount(root: HTMLElement) {
  defineDashboardOrders()

  const el = document.createElement('us-dashboard-orders') as DashboardOrdersElement
  const apply = () => {
    el.orders = orders
  }
  apply()

  el.addEventListener('refund', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Refunded #${e.id}`)
  })
  root.append(el)
}
