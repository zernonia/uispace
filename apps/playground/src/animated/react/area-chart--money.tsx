/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { AreaChart } from '@registry/react/area-chart'
import { trafficSeries, trafficRows, shuffleRows, money } from '../items'

export function Example() {
  const [data, setData] = useState(trafficRows)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Visitors by channel</small><b>184,920</b></span><em className="scene-delta">↑ 12.4%</em><span className="scene-range">Jan – Sep</span></div>
      <div data-slot="stack">
        <AreaChart series={trafficSeries} data={data} stacked={true} format={money} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data))}>New data</button></div>
      </div>
    </div>
  )
}
