// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { CandlestickChart } from '@registry/solid/candlestick-chart'
import { candles, usd, shuffleCandles } from '../items'

export function Example() {
  const [data, setData] = createSignal(candles.slice(0, 10))
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>UVRS</small><b>$140.37</b></span><span class="scene-range">First ten sessions</span></div>
      <div data-slot="stack">
        <CandlestickChart data={data()} format={usd} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleCandles())}>New data</button></div>
      </div>
    </div>
  )
}
