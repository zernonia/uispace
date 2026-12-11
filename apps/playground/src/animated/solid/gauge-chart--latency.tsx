// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { GaugeChart } from '@registry/solid/gauge-chart'
import { gaugeZones, nextScore, latencyZones } from '../items'

export function Example() {
  const [value, setValue] = createSignal(182)
  return (
    <div class="demo-scene scene-chart scene-chart-gauge">
      <div class="scene-chart-head"><span><small>API gateway</small><b>Latency</b></span><span class="scene-range">Updated 1m ago</span></div>
      <div data-slot="stack">
        <GaugeChart value={value()} label={'Latency, ms'} zones={latencyZones} max={400} />
        <div data-slot="controls"><button type="button" onClick={() => setValue(nextScore(value()))}>New value</button></div>
      </div>
    </div>
  )
}
