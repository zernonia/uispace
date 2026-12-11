/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { PyramidChart } from '@registry/react/pyramid-chart'
import { populationRows, shufflePairs, surveyRows } from '../items'

export function Example() {
  const [data, setData] = useState(surveyRows)
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>How do you rate us?</small><b>277 agree</b></span><span className="scene-range">Survey, 388 answers</span></div>
      <div data-slot="stack">
        <PyramidChart data={data} left={'Disagree'} right={'Agree'} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shufflePairs(data))}>New data</button></div>
      </div>
    </div>
  )
}
