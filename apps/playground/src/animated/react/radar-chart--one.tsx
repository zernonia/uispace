/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { RadarChart } from '@registry/react/radar-chart'
import { skillSeries, skillRows, shuffleRows } from '../items'

export function Example() {
  const [data, setData] = useState(skillRows)
  return (
    <div className="demo-scene scene-chart scene-chart-narrow">
      <div className="scene-chart-head"><span><small>Team skills</small><b>82 / 100</b></span><em className="scene-delta">↑ 5</em><span className="scene-range">vs industry</span></div>
      <div data-slot="stack">
        <RadarChart series={skillSeries.slice(0, 1)} data={data} max={100} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data))}>New data</button></div>
      </div>
    </div>
  )
}
