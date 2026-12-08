// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ColumnChart } from '@registry/solid/column-chart'
import { revenueSeries, revenueRows, shuffleRows } from '../items'

export function Example() {
  const [data, setData] = createSignal(revenueRows)
  const [stacked, setStacked] = createSignal(false)
  return (
    <div data-slot="stack">
      <ColumnChart series={revenueSeries} data={data()} stacked={stacked()} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data()))}>New data</button><button type="button" onClick={() => setStacked(!stacked())}>Stack or group</button></div>
    </div>
  )
}
