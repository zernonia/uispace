/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DashboardOverview } from '@registry/react/dashboard-overview'
import { useLog } from '../../components/react/log'
import { overviewRanges } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DashboardOverview heading={'Your numbers at a glance'} subheading={'Switch the range: every card and chart follows.'} ranges={overviewRanges} onRangeChange={(e) => log(`Range: ${e.range}`)} />
  )
}
