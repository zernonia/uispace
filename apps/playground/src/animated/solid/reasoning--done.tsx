// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Reasoning } from '@registry/solid/reasoning'
import { thought } from '../items'

export function Example() {
  const [streaming, setStreaming] = createSignal(false)
  return (
    <div data-slot="stack">
      <Reasoning text={thought} streaming={streaming()} duration={4} />
      <div data-slot="controls"><button type="button" onClick={() => setStreaming(!streaming())}>Toggle streaming</button></div>
    </div>
  )
}
