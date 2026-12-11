/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ComposedChart } from '@registry/react/composed-chart'
import { composedSeries, composedRows, shuffleRows, usdWhole } from '../items'

export function Example() {
  const [data, setData] = useState(composedRows)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Revenue, costs and profit</small><b>$212k</b></span><em className="scene-delta">↑ 14.2%</em><span className="scene-range">Jan – Aug</span></div>
      <div data-slot="stack">
        <ComposedChart series={composedSeries} data={data} format={usdWhole} curve={'linear'} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data))}>New data</button></div>
      </div>
    </div>
  )
}
