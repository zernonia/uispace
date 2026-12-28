// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { FlipCounter } from '@registry/solid/flip-counter'
import { newYear } from '../items'

export function Example() {
  const [raised, setRaised] = createSignal(18460)
  return (
    <div class="demo-scene scene-flips">
      <span class="scene-who"><b>Until the new year</b><small>By this device’s clock</small></span>
      <FlipCounter label={'Until the new year'} to={newYear} />
    </div>
  )
}
