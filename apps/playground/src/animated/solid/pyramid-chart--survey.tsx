// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { PyramidChart } from '@registry/solid/pyramid-chart'
import { populationRows, shufflePairs, surveyRows } from '../items'

export function Example() {
  const [data, setData] = createSignal(surveyRows)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>How do you rate us?</small><b>277 agree</b></span><span class="scene-range">Survey, 388 answers</span></div>
      <div data-slot="stack">
        <PyramidChart data={data()} left={'Disagree'} right={'Agree'} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shufflePairs(data()))}>New data</button></div>
      </div>
    </div>
  )
}
