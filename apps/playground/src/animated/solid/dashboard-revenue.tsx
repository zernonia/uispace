// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DashboardRevenue } from '@registry/solid/dashboard-revenue'
import { useLog } from '../../components/solid/log'
import { revenueStreams, revenueRanges } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DashboardRevenue heading={'Revenue'} series={revenueStreams} ranges={revenueRanges} onRangeChange={(e) => log(`Showing ${e.id}`)} />
  )
}
