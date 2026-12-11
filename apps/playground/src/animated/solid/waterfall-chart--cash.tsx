// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { WaterfallChart } from '@registry/solid/waterfall-chart'
import { profitBridge, shuffleSteps, usdWhole, cashBridge } from '../items'

export function Example() {
  const [data, setData] = createSignal(cashBridge)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Cash flow</small><b>$133k</b></span><span class="scene-range">March, in thousands</span></div>
      <div data-slot="stack">
        <WaterfallChart data={data()} format={usdWhole} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleSteps(data()))}>New data</button></div>
      </div>
    </div>
  )
}
