/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { GaugeChart } from '@registry/react/gauge-chart'
import { gaugeZones, nextScore } from '../items'

export function Example() {
  const [value, setValue] = useState(72)
  return (
    <div className="demo-scene scene-chart scene-chart-gauge">
      <div className="scene-chart-head"><span><small>Hollow Oak Coffee</small><b>Account health</b></span><span className="scene-range">Updated 5m ago</span></div>
      <div data-slot="stack">
        <GaugeChart value={value} label={'Health score'} zones={gaugeZones} />
        <div data-slot="controls"><button type="button" onClick={() => setValue(nextScore(value))}>New value</button></div>
      </div>
    </div>
  )
}
