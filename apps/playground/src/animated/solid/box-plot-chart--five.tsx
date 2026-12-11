// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { BoxPlotChart } from '@registry/solid/box-plot-chart'
import { responseTimes, shuffleGroups, millis, scoreBoxes } from '../items'

export function Example() {
  const [data, setData] = createSignal(scoreBoxes)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Review scores</small><b>Median 69</b></span><span class="scene-range">Spring cohort</span></div>
      <div data-slot="stack">
        <BoxPlotChart data={data()} label={'Review scores out of 100'} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleGroups(data()))}>New data</button></div>
      </div>
    </div>
  )
}
