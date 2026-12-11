/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CalendarPlanner } from '@registry/react/calendar-planner'
import { useLog } from '../../components/react/log'
import { plannerDays } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CalendarPlanner heading={'Your week'} subheading={'Pick a day to see what is on.'} days={plannerDays} value={'2026-12-15'} onSelect={(e) => log(`Day: ${e.date}`)} />
  )
}
