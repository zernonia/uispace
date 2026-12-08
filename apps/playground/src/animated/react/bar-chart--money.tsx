/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { BarChart } from '@registry/react/bar-chart'
import { monthly, shuffle } from '../items'

export function Example() {
  const [data, setData] = useState(monthly)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>New subscriptions</small><b>1,906</b></span><em className="scene-delta">↑ 21%</em><span className="scene-range">Last 6 months</span></div>
      <div data-slot="stack">
        <BarChart data={data} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data))}>New data</button></div>
      </div>
    </div>
  )
}
