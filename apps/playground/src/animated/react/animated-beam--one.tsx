/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AnimatedBeam } from '@registry/react/animated-beam'
import { beamFrom, beamTo } from '../items'

export function Example() {
  return (
    <AnimatedBeam from={beamFrom.slice(0, 1)} to={beamTo} hub={'core'} />
  )
}
