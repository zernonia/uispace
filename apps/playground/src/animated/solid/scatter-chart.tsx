// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ScatterChart } from '@registry/solid/scatter-chart'
import { dealSeries, dealPoints, jiggle } from '../items'

export function Example() {
  const [points, setPoints] = createSignal(dealPoints)
  return (
    <div data-slot="stack">
      <ScatterChart series={dealSeries} points={points()} xLabel={'Days to close'} yLabel={'Deal size ($k)'} />
      <div data-slot="controls"><button type="button" onClick={() => setPoints(jiggle(points()))}>New data</button></div>
    </div>
  )
}
