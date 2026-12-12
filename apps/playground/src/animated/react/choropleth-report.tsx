/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ChoroplethReport } from '@registry/react/choropleth-report'
import { useLog } from '../../components/react/log'
import { worldAtlas, countryMetrics } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ChoroplethReport heading={'Where the sales come from'} subheading={'Switch the metric: the map and the ranking follow.'} geo={worldAtlas} metrics={countryMetrics} onMetricChange={(e) => log(`Metric: ${e.id}`)} />
  )
}
