// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BarList } from '@registry/solid/bar-list'
import { topPages, plansRevenue, money } from '../items'

export function Example() {
  return (
    <div class="demo-scene scene-chart scene-chart-narrow">
      <div class="scene-chart-head"><span><small>Revenue by plan</small><b>$43,300</b></span><span class="scene-range">This month</span></div>
      <BarList data={plansRevenue} valueLabel={'revenue'} format={money} />
    </div>
  )
}
