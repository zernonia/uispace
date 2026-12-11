/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DonutChart } from '@registry/react/donut-chart'
import { traffic, browsers } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-chart scene-chart-narrow">
      <div className="scene-chart-head"><span><small>Traffic sources</small><b>9,640</b></span><em className="scene-delta">↑ 3.2%</em><span className="scene-range">This week</span></div>
      <DonutChart data={browsers} label={'Visitors'} />
    </div>
  )
}
