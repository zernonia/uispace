/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeatmapChart } from '@registry/react/heatmap-chart'
import { activity } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-chart scene-chart-wide">
      <div className="scene-chart-head"><span><small>Contributions</small><b>845</b></span><em className="scene-delta">↑ 31%</em><span className="scene-range">Last 6 months</span></div>
      <HeatmapChart data={activity} unit={'commits'} levels={3} />
    </div>
  )
}
