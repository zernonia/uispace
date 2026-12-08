// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { GaugeChart } from '@registry/solid/gauge-chart'
import { gaugeZones, nextScore } from '../items'

export function Example() {
  const [value, setValue] = createSignal(72)
  return (
    <div data-slot="stack">
      <GaugeChart value={value()} label={'Health score'} zones={gaugeZones} />
      <div data-slot="controls"><button type="button" onClick={() => setValue(nextScore(value()))}>New value</button></div>
    </div>
  )
}
