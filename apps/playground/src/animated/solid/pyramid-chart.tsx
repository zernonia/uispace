// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { PyramidChart } from '@registry/solid/pyramid-chart'
import { populationRows, shufflePairs } from '../items'

export function Example() {
  const [data, setData] = createSignal(populationRows)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Population by age</small><b>8.9k</b></span><span class="scene-range">Census 2026</span></div>
      <div data-slot="stack">
        <PyramidChart data={data()} left={'Men'} right={'Women'} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shufflePairs(data()))}>New data</button></div>
      </div>
    </div>
  )
}
