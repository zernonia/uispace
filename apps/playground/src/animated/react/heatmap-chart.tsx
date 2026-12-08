/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeatmapChart } from '@registry/react/heatmap-chart'
import { activity } from '../items'

export function Example() {
  return (
    <HeatmapChart data={activity} unit={'commits'} />
  )
}
