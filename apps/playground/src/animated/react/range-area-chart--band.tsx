/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { RangeAreaChart } from '@registry/react/range-area-chart'
import { temperatures, celsius, shuffleRanges, bandOnly } from '../items'

export function Example() {
  const [data, setData] = useState(bandOnly)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Lisbon, daily range</small><b>8° – 28°</b></span><span className="scene-range">Lows and highs</span></div>
      <div data-slot="stack">
        <RangeAreaChart data={data} label={'Average'} format={celsius} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRanges(data))}>New data</button></div>
      </div>
    </div>
  )
}
