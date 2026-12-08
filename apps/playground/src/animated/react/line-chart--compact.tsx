/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { LineChart } from '@registry/react/line-chart'
import { visitors, shuffle } from '../items'

export function Example() {
  const [data, setData] = useState(visitors)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Daily visitors</small><b>3,214</b></span><em className="scene-delta">↑ 4.6%</em><span className="scene-range">This week</span></div>
      <div data-slot="stack">
        <LineChart data={data} format={{ notation: 'compact' }} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data))}>New data</button></div>
      </div>
    </div>
  )
}
