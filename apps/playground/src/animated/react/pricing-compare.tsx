/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PricingCompare } from '@registry/react/pricing-compare'
import { comparePlans, compareRows } from '../items'

export function Example() {
  return (
    <PricingCompare title={'Compare plans'} plans={comparePlans} rows={compareRows} />
  )
}
