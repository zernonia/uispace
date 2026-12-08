/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FeaturesShowcase } from '@registry/react/features-showcase'
import { ledgerShowcase } from '../items'

export function Example() {
  return (
    <FeaturesShowcase eyebrow={'Inside Tally'} title={'Everything between “sent” and “paid”'} subtitle={'Four screens you will actually use. The rest of the app stays out of the way.'} items={ledgerShowcase} />
  )
}
