/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { LineChart } from '@registry/react/line-chart'
import { visitors, shuffle, money, monthly } from '../items'

export function Example() {
  const [data, setData] = useState(monthly)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Monthly revenue</small><b>$1,692</b></span><span className="scene-range">Jan – Jul</span></div>
      <div data-slot="stack">
        <LineChart data={data} format={money} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data))}>New data</button></div>
      </div>
    </div>
  )
}
