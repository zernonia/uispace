/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { GaugeChart } from '@registry/react/gauge-chart'
import { gaugeZones, nextScore } from '../items'

export function Example() {
  const [value, setValue] = useState(72)
  return (
    <div className="demo-scene scene-chart scene-chart-gauge">
      <div className="scene-chart-head"><span><small>web-1</small><b>Load</b></span><span className="scene-range">Updated just now</span></div>
      <div data-slot="stack">
        <GaugeChart value={value} label={'CPU'} />
        <div data-slot="controls"><button type="button" onClick={() => setValue(nextScore(value))}>New value</button></div>
      </div>
    </div>
  )
}
