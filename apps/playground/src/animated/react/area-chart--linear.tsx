/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { AreaChart } from '@registry/react/area-chart'
import { trafficSeries, trafficRows, shuffleRows } from '../items'

export function Example() {
  const [data, setData] = useState(trafficRows)
  return (
    <div data-slot="stack">
      <AreaChart series={trafficSeries} data={data} stacked={true} curve={'linear'} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data))}>New data</button></div>
    </div>
  )
}
