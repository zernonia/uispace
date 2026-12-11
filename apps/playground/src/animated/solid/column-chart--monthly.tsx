// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ColumnChart } from '@registry/solid/column-chart'
import { revenueSeries, revenueRows, shuffleRows, trafficSeries, trafficRows } from '../items'

export function Example() {
  const [data, setData] = createSignal(trafficRows)
  const [stacked, setStacked] = createSignal(false)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Visitors by channel</small><b>184,920</b></span><span class="scene-range">Jan – Dec</span></div>
      <div data-slot="stack">
        <ColumnChart series={trafficSeries} data={data()} stacked={stacked()} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data()))}>New data</button><button type="button" onClick={() => setStacked(!stacked())}>Stack or group</button></div>
      </div>
    </div>
  )
}
