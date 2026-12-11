/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ColumnChart } from '@registry/react/column-chart'
import { revenueSeries, revenueRows, shuffleRows, trafficSeries, trafficRows } from '../items'

export function Example() {
  const [data, setData] = useState(trafficRows)
  const [stacked, setStacked] = useState(false)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Visitors by channel</small><b>184,920</b></span><span className="scene-range">Jan – Dec</span></div>
      <div data-slot="stack">
        <ColumnChart series={trafficSeries} data={data} stacked={stacked} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data))}>New data</button><button type="button" onClick={() => setStacked(!stacked)}>Stack or group</button></div>
      </div>
    </div>
  )
}
