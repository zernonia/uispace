/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AnimatedTooltip } from '@registry/react/animated-tooltip'
import { tooltipPeople } from '../items'

export function Example() {
  return (
    <AnimatedTooltip items={tooltipPeople.slice(0, 2)} />
  )
}
