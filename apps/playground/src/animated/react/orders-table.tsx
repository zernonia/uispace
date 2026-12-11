/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { OrdersTable } from '@registry/react/orders-table'
import { orderRows } from '../items'

export function Example() {
  return (
    <OrdersTable heading={'Orders'} subheading={'Search, filter, sort.'} orders={orderRows} />
  )
}
