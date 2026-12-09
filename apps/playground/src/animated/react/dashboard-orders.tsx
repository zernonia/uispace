/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DashboardOrders } from '@registry/react/dashboard-orders'
import { useLog } from '../../components/react/log'
import { orders } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DashboardOrders orders={orders} onRefund={(e) => log(`Refunded #${e.id}`)} />
  )
}
