/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { TreemapChart } from '@registry/react/treemap-chart'
import { bundleTree, shuffleTree, kilobytes, browsers } from '../items'

export function Example() {
  const [data, setData] = useState(browsers)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Browsers</small><b>11,820</b></span><span className="scene-range">Sessions, May</span></div>
      <div data-slot="stack">
        <TreemapChart data={data} label={'Browsers'} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleTree(data))}>New data</button></div>
      </div>
    </div>
  )
}
