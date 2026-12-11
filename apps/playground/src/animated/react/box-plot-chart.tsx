/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { BoxPlotChart } from '@registry/react/box-plot-chart'
import { responseTimes, shuffleGroups, millis } from '../items'

export function Example() {
  const [data, setData] = useState(responseTimes)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Response time by endpoint</small><b>p50 214 ms</b></span><span className="scene-range">Last hour</span></div>
      <div data-slot="stack">
        <BoxPlotChart data={data} label={'Milliseconds, 40 requests each'} format={millis} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleGroups(data))}>New data</button></div>
      </div>
    </div>
  )
}
