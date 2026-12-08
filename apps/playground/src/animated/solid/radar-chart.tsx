// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { RadarChart } from '@registry/solid/radar-chart'
import { skillSeries, skillRows, shuffleRows } from '../items'

export function Example() {
  const [data, setData] = createSignal(skillRows)
  return (
    <div data-slot="stack">
      <RadarChart series={skillSeries} data={data()} max={100} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data()))}>New data</button></div>
    </div>
  )
}
