// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ScatterChart } from '@registry/solid/scatter-chart'
import { dealSeries, dealPoints, jiggle } from '../items'

export function Example() {
  const [points, setPoints] = createSignal(dealPoints)
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Deals closed vs lost</small><b>$2.4M</b></span><em class="scene-delta">↑ 9.2%</em><span class="scene-range">Pipeline, Q3</span></div>
      <div data-slot="stack">
        <ScatterChart series={dealSeries.slice(0, 1)} points={points()} xLabel={'Days to close'} yLabel={'Deal size ($k)'} />
        <div data-slot="controls"><button type="button" onClick={() => setPoints(jiggle(points()))}>New data</button></div>
      </div>
    </div>
  )
}
