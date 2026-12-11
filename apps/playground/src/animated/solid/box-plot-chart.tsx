// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { BoxPlotChart } from '@registry/solid/box-plot-chart'
import { responseTimes, shuffleGroups, millis } from '../items'

export function Example() {
  const [data, setData] = createSignal(responseTimes)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Response time by endpoint</small><b>p50 214 ms</b></span><span class="scene-range">Last hour</span></div>
      <div data-slot="stack">
        <BoxPlotChart data={data()} label={'Milliseconds, 40 requests each'} format={millis} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleGroups(data()))}>New data</button></div>
      </div>
    </div>
  )
}
