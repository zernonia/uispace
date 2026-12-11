/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ScatterChart } from '@registry/react/scatter-chart'
import { dealSeries, dealPoints, jiggle } from '../items'

export function Example() {
  const [points, setPoints] = useState(dealPoints)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Deals closed vs lost</small><b>$2.4M</b></span><em className="scene-delta">↑ 9.2%</em><span className="scene-range">Pipeline, Q3</span></div>
      <div data-slot="stack">
        <ScatterChart series={dealSeries.slice(0, 1)} points={points} xLabel={'Days to close'} yLabel={'Deal size ($k)'} />
        <div data-slot="controls"><button type="button" onClick={() => setPoints(jiggle(points))}>New data</button></div>
      </div>
    </div>
  )
}
