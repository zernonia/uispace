/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { WaterfallChart } from '@registry/react/waterfall-chart'
import { profitBridge, shuffleSteps, usdWhole, cashBridge } from '../items'

export function Example() {
  const [data, setData] = useState(cashBridge)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Cash flow</small><b>$133k</b></span><span className="scene-range">March, in thousands</span></div>
      <div data-slot="stack">
        <WaterfallChart data={data} format={usdWhole} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleSteps(data))}>New data</button></div>
      </div>
    </div>
  )
}
