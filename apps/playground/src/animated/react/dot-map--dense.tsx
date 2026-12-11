/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { DotMap } from '@registry/react/dot-map'
import { worldLand, liveVisitors, visit, wholeNumber } from '../items'

export function Example() {
  const [points, setPoints] = useState(liveVisitors)
  return (
    <div className="demo-scene scene-map scene-map-wide">
      <div data-slot="stack">
        <DotMap geo={worldLand} points={points} label={'Visitors right now'} format={wholeNumber} spacing={6} top={3} />
        <div data-slot="controls"><button type="button" onClick={() => setPoints(visit(points))}>New visitor</button></div>
      </div>
    </div>
  )
}
