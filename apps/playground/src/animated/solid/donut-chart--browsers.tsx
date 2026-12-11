// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DonutChart } from '@registry/solid/donut-chart'
import { traffic, browsers } from '../items'

export function Example() {
  return (
    <div class="demo-scene scene-chart scene-chart-narrow">
      <div class="scene-chart-head"><span><small>Traffic sources</small><b>9,640</b></span><em class="scene-delta">↑ 3.2%</em><span class="scene-range">This week</span></div>
      <DonutChart data={browsers} label={'Visitors'} />
    </div>
  )
}
