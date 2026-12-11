// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { AreaChart } from '@registry/solid/area-chart'
import { trafficSeries, trafficRows, shuffleRows, money } from '../items'

export function Example() {
  const [data, setData] = createSignal(trafficRows)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Visitors by channel</small><b>184,920</b></span><em class="scene-delta">↑ 12.4%</em><span class="scene-range">Jan – Sep</span></div>
      <div data-slot="stack">
        <AreaChart series={trafficSeries} data={data()} stacked={true} format={money} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data()))}>New data</button></div>
      </div>
    </div>
  )
}
