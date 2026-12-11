// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { CandlestickChart } from '@registry/solid/candlestick-chart'
import { candles, usd, shuffleCandles } from '../items'

export function Example() {
  const [data, setData] = createSignal(candles)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>UVRS</small><b>$151.84</b></span><em class="scene-delta">↑ 6.9%</em><span class="scene-range">Daily, Nov</span></div>
      <div data-slot="stack">
        <CandlestickChart data={data()} format={usd} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleCandles())}>New data</button></div>
      </div>
    </div>
  )
}
