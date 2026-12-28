// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { FlipCounter } from '@registry/solid/flip-counter'

export function Example() {
  const [raised, setRaised] = createSignal(18460)
  return (
    <div class="demo-scene scene-flips">
      <span class="scene-who"><b>For the new lifeboat</b><small>Raised so far, by 312 people</small></span>
      <div data-slot="stack">
        <FlipCounter value={raised()} from={16900} leading={'€'} label={'Raised so far'} />
        <div data-slot="controls"><button type="button" onClick={() => setRaised(raised() + 5)}>Give €5</button><button type="button" onClick={() => setRaised(raised() + 250)}>Give €250</button><button type="button" onClick={() => setRaised(18460)}>Start again</button></div>
      </div>
    </div>
  )
}
