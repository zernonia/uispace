/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Reasoning } from '@registry/react/reasoning'
import { thought, shortThought } from '../items'

export function Example() {
  const [streaming, setStreaming] = useState(true)
  return (
    <div className="demo-scene scene-answer">
      <p className="scene-ask">Why does the motion feel the same everywhere?</p>
      <div data-slot="stack">
        <Reasoning text={shortThought} streaming={streaming} />
        <div data-slot="controls"><button type="button" onClick={() => setStreaming(!streaming)}>Toggle streaming</button></div>
      </div>
    </div>
  )
}
