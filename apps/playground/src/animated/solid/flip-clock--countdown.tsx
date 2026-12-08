// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FlipClock } from '@registry/solid/flip-clock'

export function Example() {
  return (
    <FlipClock to={Date.now() + 3600000} />
  )
}
