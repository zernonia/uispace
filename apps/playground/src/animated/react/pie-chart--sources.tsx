/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { PieChart } from '@registry/react/pie-chart'
import { browsers, shuffle, traffic } from '../items'

export function Example() {
  const [data, setData] = useState(traffic)
  return (
    <div className="demo-scene scene-chart scene-chart-narrow">
      <div className="scene-chart-head"><span><small>Traffic sources</small><b>9,640</b></span><span className="scene-range">Sessions, May</span></div>
      <div data-slot="stack">
        <PieChart data={data} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data))}>New data</button></div>
      </div>
    </div>
  )
}
