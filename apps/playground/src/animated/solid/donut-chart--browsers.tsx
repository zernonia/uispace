// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DonutChart } from '@registry/solid/donut-chart'
import { traffic, browsers } from '../items'

export function Example() {
  return (
    <div class="demo-scene scene-chart scene-chart-narrow">
      <div class="scene-chart-head"><span><small>Browsers</small><b>11,820</b></span><span class="scene-range">This week</span></div>
      <DonutChart data={browsers} label={'Visitors'} />
    </div>
  )
}
