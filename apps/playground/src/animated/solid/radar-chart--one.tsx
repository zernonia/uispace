// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { RadarChart } from '@registry/solid/radar-chart'
import { skillSeries, skillRows, shuffleRows } from '../items'

export function Example() {
  const [data, setData] = createSignal(skillRows)
  return (
    <div class="demo-scene scene-chart scene-chart-narrow">
      <div class="scene-chart-head"><span><small>Team skills</small><b>82 / 100</b></span><em class="scene-delta">↑ 5</em><span class="scene-range">vs industry</span></div>
      <div data-slot="stack">
        <RadarChart series={skillSeries.slice(0, 1)} data={data()} max={100} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data()))}>New data</button></div>
      </div>
    </div>
  )
}
