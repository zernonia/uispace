/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { BoxPlotChart } from '@registry/react/box-plot-chart'
import { responseTimes, shuffleGroups, millis, scoreBoxes } from '../items'

export function Example() {
  const [data, setData] = useState(scoreBoxes)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Review scores</small><b>Median 69</b></span><span className="scene-range">Spring cohort</span></div>
      <div data-slot="stack">
        <BoxPlotChart data={data} label={'Review scores out of 100'} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleGroups(data))}>New data</button></div>
      </div>
    </div>
  )
}
