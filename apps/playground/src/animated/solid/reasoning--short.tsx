// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Reasoning } from '@registry/solid/reasoning'
import { thought, shortThought } from '../items'

export function Example() {
  const [streaming, setStreaming] = createSignal(true)
  return (
    <div data-slot="stack">
      <Reasoning text={shortThought} streaming={streaming()} />
      <div data-slot="controls"><button type="button" onClick={() => setStreaming(!streaming())}>Toggle streaming</button></div>
    </div>
  )
}
