/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ScatterChart } from '@registry/react/scatter-chart'
import { dealSeries, dealPoints, jiggle } from '../items'

export function Example() {
  const [points, setPoints] = useState(dealPoints)
  return (
    <div data-slot="stack">
      <ScatterChart series={dealSeries} points={points} xLabel={'Days to close'} yLabel={'Deal size ($k)'} />
      <div data-slot="controls"><button type="button" onClick={() => setPoints(jiggle(points))}>New data</button></div>
    </div>
  )
}
