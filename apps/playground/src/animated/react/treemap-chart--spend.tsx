/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { TreemapChart } from '@registry/react/treemap-chart'
import { bundleTree, shuffleTree, kilobytes, spendTree, usdCompact } from '../items'

export function Example() {
  const [data, setData] = useState(spendTree)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Spend by team</small><b>$1.94M</b></span><span className="scene-range">Click a tile to open it</span></div>
      <div data-slot="stack">
        <TreemapChart data={data} label={'Spend'} format={usdCompact} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleTree(data))}>New data</button></div>
      </div>
    </div>
  )
}
