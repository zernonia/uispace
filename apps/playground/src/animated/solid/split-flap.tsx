// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { SplitFlap } from '@registry/solid/split-flap'
import { boards } from '../items'

export function Example() {
  const [at, setAt] = createSignal(0)
  return (
    <div data-slot="stack">
      <SplitFlap lines={boards[at()]} label={'Departures'} />
      <div data-slot="controls"><button type="button" onClick={() => setAt(at() === 0 ? 1 : 0)}>Next departures</button></div>
    </div>
  )
}
