/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ActivityRings } from '@registry/react/activity-rings'
import { useLog } from '../../components/react/log'
import { ringDays } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ActivityRings heading={'Close your rings'} subheading={'Move, exercise, stand.'} days={ringDays} onDayChange={(e) => log(`Day ${e.id}`)} />
  )
}
