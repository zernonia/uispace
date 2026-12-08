/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PricingToggle } from '@registry/react/pricing-toggle'
import { useLog } from '../../components/react/log'
import { plans } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PricingToggle title={'Simple pricing'} subtitle={'Start free. Upgrade when your team grows.'} plans={plans} yearly={true} currency={'EUR'} onSelect={(e) => log(`Chose ${e.plan}, ${e.yearly ? "yearly" : "monthly"}`)} />
  )
}
