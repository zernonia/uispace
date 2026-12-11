/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { RangeAreaChart } from '@registry/react/range-area-chart'
import { temperatures, celsius, shuffleRanges, salesForecast } from '../items'

export function Example() {
  const [data, setData] = useState(salesForecast)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Sales forecast</small><b>$2.1k</b></span><span className="scene-range">Next ten weeks</span></div>
      <div data-slot="stack">
        <RangeAreaChart data={data} label={'Forecast'} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRanges(data))}>New data</button></div>
      </div>
    </div>
  )
}
