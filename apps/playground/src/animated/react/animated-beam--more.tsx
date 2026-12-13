/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AnimatedBeam } from '@registry/react/animated-beam'
import { beamFrom, beamTo, beamFromMore } from '../items'

export function Example() {
  return (
    <AnimatedBeam from={beamFromMore} to={beamTo} hub={'uispace'} />
  )
}
