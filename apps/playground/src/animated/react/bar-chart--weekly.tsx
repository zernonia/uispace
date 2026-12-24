/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { BarChart } from '@registry/react/bar-chart'
import { monthly, shuffle, visitors } from '../items'

export function Example() {
  const [data, setData] = useState(visitors)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Daily visitors</small><b>13,870</b></span><span className="scene-range">This week</span></div>
      <div data-slot="stack">
        <BarChart data={data} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data))}>New data</button></div>
      </div>
    </div>
  )
}
