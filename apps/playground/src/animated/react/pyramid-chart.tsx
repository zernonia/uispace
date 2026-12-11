/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { PyramidChart } from '@registry/react/pyramid-chart'
import { populationRows, shufflePairs } from '../items'

export function Example() {
  const [data, setData] = useState(populationRows)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Population by age</small><b>8.9k</b></span><span className="scene-range">Census 2026</span></div>
      <div data-slot="stack">
        <PyramidChart data={data} left={'Men'} right={'Women'} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shufflePairs(data))}>New data</button></div>
      </div>
    </div>
  )
}
