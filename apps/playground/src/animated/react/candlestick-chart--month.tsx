/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { CandlestickChart } from '@registry/react/candlestick-chart'
import { candles, usd, shuffleCandles } from '../items'

export function Example() {
  const [data, setData] = useState(candles.slice(0, 10))
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>UVRS</small><b>$140.37</b></span><span className="scene-range">First ten sessions</span></div>
      <div data-slot="stack">
        <CandlestickChart data={data} format={usd} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleCandles())}>New data</button></div>
      </div>
    </div>
  )
}
