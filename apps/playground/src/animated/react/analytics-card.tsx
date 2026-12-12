/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AnalyticsCard } from '@registry/react/analytics-card'
import { worldLand, liveVisitors } from '../items'

export function Example() {
  return (
    <AnalyticsCard label={'Active users'} value={12480} previous={11206} period={'last week'} geo={worldLand} points={liveVisitors} />
  )
}
