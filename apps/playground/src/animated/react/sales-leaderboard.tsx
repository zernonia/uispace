/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SalesLeaderboard } from '@registry/react/sales-leaderboard'
import { useLog } from '../../components/react/log'
import { salesReps, salesPeriods } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SalesLeaderboard heading={'Leaderboard'} subheading={'Who closed the most.'} reps={salesReps} periods={salesPeriods} onPeriodChange={(e) => log(`Period ${e.id}`)} />
  )
}
