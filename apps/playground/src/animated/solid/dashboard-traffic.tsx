// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DashboardTraffic } from '@registry/solid/dashboard-traffic'
import { deviceSeries, weekDays, trafficLists } from '../items'

export function Example() {
  return (
    <DashboardTraffic heading={'Visitors'} subtitle={'last 7 days'} series={deviceSeries} days={weekDays} lists={trafficLists} />
  )
}
