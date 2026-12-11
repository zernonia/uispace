// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { WaterfallChart } from '@registry/solid/waterfall-chart'
import { profitBridge, shuffleSteps, usdWhole } from '../items'

export function Example() {
  const [data, setData] = createSignal(profitBridge)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>From revenue to profit</small><b>$92k</b></span><span class="scene-range">Q3, in thousands</span></div>
      <div data-slot="stack">
        <WaterfallChart data={data()} format={usdWhole} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleSteps(data()))}>New data</button></div>
      </div>
    </div>
  )
}
