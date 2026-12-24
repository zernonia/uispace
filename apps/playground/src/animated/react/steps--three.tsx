/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Steps } from '@registry/react/steps'
import { stepsList } from '../items'

export function Example() {
  const [current, setCurrent] = useState(1)
  return (
    <div className="demo-scene scene-steps">
      <span className="scene-who"><b>Set up your account</b><small>About two minutes left</small></span>
      <div data-slot="stack">
        <Steps items={stepsList.slice(0, 3)} current={current} />
        <div data-slot="controls"><button type="button" onClick={() => setCurrent(Math.max(0, current - 1))}>Back</button><button type="button" onClick={() => setCurrent(Math.min(2, current + 1))}>Next</button></div>
      </div>
    </div>
  )
}
