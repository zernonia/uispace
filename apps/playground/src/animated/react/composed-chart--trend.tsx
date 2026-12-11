/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ComposedChart } from '@registry/react/composed-chart'
import { composedSeries, composedRows, shuffleRows, usdWhole, trendSeries, trendRows } from '../items'

export function Example() {
  const [data, setData] = useState(trendRows)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Sign-ups against target</small><b>2,846</b></span><span className="scene-range">This week</span></div>
      <div data-slot="stack">
        <ComposedChart series={trendSeries} data={data} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data))}>New data</button></div>
      </div>
    </div>
  )
}
