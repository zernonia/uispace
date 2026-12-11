// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { RangeAreaChart } from '@registry/solid/range-area-chart'
import { temperatures, celsius, shuffleRanges, salesForecast } from '../items'

export function Example() {
  const [data, setData] = createSignal(salesForecast)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Sales forecast</small><b>$2.1k</b></span><span class="scene-range">Next ten weeks</span></div>
      <div data-slot="stack">
        <RangeAreaChart data={data()} label={'Forecast'} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRanges(data()))}>New data</button></div>
      </div>
    </div>
  )
}
