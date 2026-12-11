// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ComposedChart } from '@registry/solid/composed-chart'
import { composedSeries, composedRows, shuffleRows, usdWhole, trendSeries, trendRows } from '../items'

export function Example() {
  const [data, setData] = createSignal(trendRows)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Sign-ups against target</small><b>2,846</b></span><span class="scene-range">This week</span></div>
      <div data-slot="stack">
        <ComposedChart series={trendSeries} data={data()} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data()))}>New data</button></div>
      </div>
    </div>
  )
}
