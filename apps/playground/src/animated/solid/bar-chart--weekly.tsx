// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { BarChart } from '@registry/solid/bar-chart'
import { monthly, shuffle, visitors } from '../items'

export function Example() {
  const [data, setData] = createSignal(visitors)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Daily visitors</small><b>13,870</b></span><span class="scene-range">This week</span></div>
      <div data-slot="stack">
        <BarChart data={data()} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data()))}>New data</button></div>
      </div>
    </div>
  )
}
