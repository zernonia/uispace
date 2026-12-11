// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ColumnChart } from '@registry/solid/column-chart'
import { revenueSeries, revenueRows, shuffleRows } from '../items'

export function Example() {
  const [data, setData] = createSignal(revenueRows)
  const [stacked, setStacked] = createSignal(false)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Revenue by stream</small><b>$412,600</b></span><em class="scene-delta">↑ 8.1%</em><span class="scene-range">By quarter</span></div>
      <div data-slot="stack">
        <ColumnChart series={revenueSeries.slice(0, 1)} data={data()} stacked={stacked()} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data()))}>New data</button><button type="button" onClick={() => setStacked(!stacked())}>Stack or group</button></div>
      </div>
    </div>
  )
}
