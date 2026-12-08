/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Reasoning } from '@registry/react/reasoning'
import { thought } from '../items'

export function Example() {
  const [streaming, setStreaming] = useState(false)
  return (
    <div data-slot="stack">
      <Reasoning text={thought} streaming={streaming} duration={4} />
      <div data-slot="controls"><button type="button" onClick={() => setStreaming(!streaming)}>Toggle streaming</button></div>
    </div>
  )
}
