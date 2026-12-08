/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FeaturesTabs } from '@registry/react/features-tabs'
import { featureTabs } from '../items'

export function Example() {
  return (
    <FeaturesTabs title={'One library, every surface'} subtitle={'Pick a tab or let it play.'} items={featureTabs} />
  )
}
