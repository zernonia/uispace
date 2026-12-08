/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FeaturesGrid } from '@registry/react/features-grid'
import { featureList } from '../items'

export function Example() {
  return (
    <FeaturesGrid title={'Everything moves the way it should'} subtitle={'Springs, gestures and physics, shared across every framework.'} items={featureList} />
  )
}
