// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DashboardOrders } from '@registry/solid/dashboard-orders'
import { useLog } from '../../components/solid/log'
import { orders } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DashboardOrders orders={orders} onRefund={(e) => log(`Refunded #${e.id}`)} />
  )
}
