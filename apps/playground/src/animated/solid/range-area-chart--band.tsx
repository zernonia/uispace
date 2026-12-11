// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { RangeAreaChart } from '@registry/solid/range-area-chart'
import { temperatures, celsius, shuffleRanges, bandOnly } from '../items'

export function Example() {
  const [data, setData] = createSignal(bandOnly)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Lisbon, daily range</small><b>8° – 28°</b></span><span class="scene-range">Lows and highs</span></div>
      <div data-slot="stack">
        <RangeAreaChart data={data()} label={'Average'} format={celsius} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRanges(data()))}>New data</button></div>
      </div>
    </div>
  )
}
