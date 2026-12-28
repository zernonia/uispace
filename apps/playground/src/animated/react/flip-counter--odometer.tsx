/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { FlipCounter } from '@registry/react/flip-counter'

export function Example() {
  const [raised, setRaised] = useState(48213)
  return (
    <div className="demo-scene scene-flips">
      <span className="scene-who"><b>Halden II</b><small>Kilometres since she was built</small></span>
      <div data-slot="stack">
        <FlipCounter value={raised} label={'Kilometres'} trailing={'km'} digits={6} separator={''} />
        <div data-slot="controls"><button type="button" onClick={() => setRaised(raised + 9)}>A crossing</button><button type="button" onClick={() => setRaised(raised + 1840)}>A season</button><button type="button" onClick={() => setRaised(raised - 9)}>Back a trip</button></div>
      </div>
    </div>
  )
}
