// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { GaugeChart } from '@registry/solid/gauge-chart'
import { gaugeZones, nextScore } from '../items'

export function Example() {
  const [value, setValue] = createSignal(72)
  return (
    <div class="demo-scene scene-chart scene-chart-gauge">
      <div class="scene-chart-head"><span><small>Hollow Oak Coffee</small><b>Account health</b></span><span class="scene-range">Updated 5m ago</span></div>
      <div data-slot="stack">
        <GaugeChart value={value()} label={'Health score'} zones={gaugeZones} />
        <div data-slot="controls"><button type="button" onClick={() => setValue(nextScore(value()))}>New value</button></div>
      </div>
    </div>
  )
}
