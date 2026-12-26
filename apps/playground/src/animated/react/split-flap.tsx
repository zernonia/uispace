/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { SplitFlap } from '@registry/react/split-flap'
import { boards } from '../items'

export function Example() {
  const [at, setAt] = useState(0)
  return (
    <div data-slot="stack">
      <SplitFlap lines={boards[at]} label={'Departures'} />
      <div data-slot="controls"><button type="button" onClick={() => setAt(at === 0 ? 1 : 0)}>Next departures</button></div>
    </div>
  )
}
