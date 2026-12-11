// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { TreemapChart } from '@registry/solid/treemap-chart'
import { bundleTree, shuffleTree, kilobytes, spendTree, usdCompact } from '../items'

export function Example() {
  const [data, setData] = createSignal(spendTree)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Spend by team</small><b>$1.94M</b></span><span class="scene-range">Click a tile to open it</span></div>
      <div data-slot="stack">
        <TreemapChart data={data()} label={'Spend'} format={usdCompact} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleTree(data()))}>New data</button></div>
      </div>
    </div>
  )
}
