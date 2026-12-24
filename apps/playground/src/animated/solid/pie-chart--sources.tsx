// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { PieChart } from '@registry/solid/pie-chart'
import { browsers, shuffle, traffic } from '../items'

export function Example() {
  const [data, setData] = createSignal(traffic)
  return (
    <div class="demo-scene scene-chart scene-chart-narrow">
      <div class="scene-chart-head"><span><small>Traffic sources</small><b>9,640</b></span><span class="scene-range">Sessions, May</span></div>
      <div data-slot="stack">
        <PieChart data={data()} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data()))}>New data</button></div>
      </div>
    </div>
  )
}
