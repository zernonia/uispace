/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { OrderSummary } from '@registry/react/order-summary'
import { useLog } from '../../components/react/log'
import { cart } from '../items'

export function Example() {
  const log = useLog()
  return (
    <OrderSummary lines={cart} currency={'EUR'} freeOver={200} shipping={9} onCheckout={(e) => log(`Checkout: ${e.total}`)} />
  )
}
