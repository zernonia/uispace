/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CheckoutSummary } from '@registry/react/checkout-summary'
import { useLog } from '../../components/react/log'
import { checkoutLines, deliveries } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CheckoutSummary lines={checkoutLines} deliveries={deliveries} onPlace={(e) => log(`Placed $${e.total} (${e.delivery})`)} />
  )
}
