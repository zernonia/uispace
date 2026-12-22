/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BarList } from '@registry/react/bar-list'
import { topPages, plansRevenue, money } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-chart scene-chart-narrow">
      <div className="scene-chart-head"><span><small>Revenue by plan</small><b>$43,300</b></span><span className="scene-range">This month</span></div>
      <BarList data={plansRevenue} valueLabel={'revenue'} format={money} />
    </div>
  )
}
