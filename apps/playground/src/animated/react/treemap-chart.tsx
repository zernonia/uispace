/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { TreemapChart } from '@registry/react/treemap-chart'
import { bundleTree, shuffleTree, kilobytes } from '../items'

export function Example() {
  const [data, setData] = useState(bundleTree)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Bundle size</small><b>1.29 MB</b></span><span className="scene-range">Click a tile to open it</span></div>
      <div data-slot="stack">
        <TreemapChart data={data} label={'Bundle'} format={kilobytes} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleTree(data))}>New data</button></div>
      </div>
    </div>
  )
}
