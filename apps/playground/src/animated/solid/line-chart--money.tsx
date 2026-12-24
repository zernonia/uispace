// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { LineChart } from '@registry/solid/line-chart'
import { visitors, shuffle, money, monthly } from '../items'

export function Example() {
  const [data, setData] = createSignal(monthly)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Monthly revenue</small><b>$1,692</b></span><span class="scene-range">Jan – Jul</span></div>
      <div data-slot="stack">
        <LineChart data={data()} format={money} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data()))}>New data</button></div>
      </div>
    </div>
  )
}
