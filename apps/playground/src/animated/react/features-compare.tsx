/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FeaturesCompare } from '@registry/react/features-compare'
import { compareFeatures } from '../items'

export function Example() {
  return (
    <FeaturesCompare heading={'Why teams switch'} subheading={'The same components, minus the glue code.'} us={'uiverse'} them={'A typical kit'} rows={compareFeatures} />
  )
}
