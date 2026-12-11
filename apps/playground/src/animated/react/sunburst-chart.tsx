/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { SunburstChart } from '@registry/react/sunburst-chart'
import { spendTree, shuffleTree, usdCompact } from '../items'

export function Example() {
  const [data, setData] = useState(spendTree)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Spend by team</small><b>$1.94M</b></span><span className="scene-range">Click a ring to open it</span></div>
      <div data-slot="stack">
        <SunburstChart data={data} label={'All spend'} format={usdCompact} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleTree(data))}>New data</button></div>
      </div>
    </div>
  )
}
