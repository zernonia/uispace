// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { AreaChart } from '@registry/solid/area-chart'
import { trafficSeries, trafficRows, shuffleRows } from '../items'

export function Example() {
  const [data, setData] = createSignal(trafficRows)
  return (
    <div data-slot="stack">
      <AreaChart series={trafficSeries} data={data()} stacked={true} curve={'linear'} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffleRows(data()))}>New data</button></div>
    </div>
  )
}
