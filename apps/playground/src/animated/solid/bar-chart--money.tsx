// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { BarChart } from '@registry/solid/bar-chart'
import { monthly, shuffle } from '../items'

export function Example() {
  const [data, setData] = createSignal(monthly)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Monthly revenue</small><b>$1,692</b></span><span class="scene-range">Jan – Jul</span></div>
      <div data-slot="stack">
        <BarChart data={data()} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data()))}>New data</button></div>
      </div>
    </div>
  )
}
