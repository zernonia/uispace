/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PricingDial } from '@registry/react/pricing-dial'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <PricingDial heading={'Pay for the seats you use'} subheading={'Turn the dial.'} perSeat={12} onChange={(e) => log(`${e.seats} seats, ${e.total}`)} />
  )
}
