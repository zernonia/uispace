/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Steps } from '@registry/react/steps'
import { stepsList } from '../items'

export function Example() {
  const [current, setCurrent] = useState(0)
  return (
    <div data-slot="stack">
      <Steps items={stepsList} current={current} />
      <div data-slot="controls"><button type="button" onClick={() => setCurrent(Math.max(0, current - 1))}>Back</button><button type="button" onClick={() => setCurrent(Math.min(3, current + 1))}>Next</button></div>
    </div>
  )
}
