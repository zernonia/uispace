/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ColumnChart } from '@registry/react/column-chart'
import { revenueSeries, revenueRows, shuffleRows } from '../items'

export function Example() {
  const [data, setData] = useState(revenueRows)
  const [stacked, setStacked] = useState(false)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Revenue by stream</small><b>$412,600</b></span><em className="scene-delta">↑ 8.1%</em><span className="scene-range">By quarter</span></div>
      <div data-slot="stack">
        <ColumnChart series={revenueSeries.slice(0, 1)} data={data} stacked={stacked} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data))}>New data</button><button type="button" onClick={() => setStacked(!stacked)}>Stack or group</button></div>
      </div>
    </div>
  )
}
