/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FeaturesSteps } from '@registry/react/features-steps'
import { howSteps } from '../items'

export function Example() {
  return (
    <FeaturesSteps title={'From install to shipped in three steps'} subtitle={'No config files, no build plugins.'} items={howSteps} />
  )
}
