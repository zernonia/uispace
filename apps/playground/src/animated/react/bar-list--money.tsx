/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BarList } from '@registry/react/bar-list'
import { topPages, plansRevenue, money } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-chart scene-chart-narrow">
      <div className="scene-chart-head"><span><small>Top pages</small><b>45,890</b></span><em className="scene-delta">↑ 6.3%</em><span className="scene-range">Last 30 days</span></div>
      <BarList data={plansRevenue} valueLabel={'revenue'} format={money} />
    </div>
  )
}
