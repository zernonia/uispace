/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ColumnChart } from '@registry/react/column-chart'
import { revenueSeries, revenueRows, shuffleRows } from '../items'

export function Example() {
  const [data, setData] = useState(revenueRows)
  const [stacked, setStacked] = useState(false)
  return (
    <div data-slot="stack">
      <ColumnChart series={revenueSeries} data={data} stacked={stacked} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data))}>New data</button><button type="button" onClick={() => setStacked(!stacked)}>Stack or group</button></div>
    </div>
  )
}
