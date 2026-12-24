/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ProgressRing } from '@registry/react/progress-ring'

export function Example() {
  const [value, setValue] = useState(42)
  return (
    <div className="demo-scene scene-ring">
      <span className="scene-who"><b>Reading goal</b><small>12 books this year</small></span>
      <div data-slot="stack">
        <ProgressRing value={value} />
        <div data-slot="controls"><button type="button" onClick={() => setValue(Math.round(Math.random() * 100))}>Shuffle</button></div>
      </div>
    </div>
  )
}
