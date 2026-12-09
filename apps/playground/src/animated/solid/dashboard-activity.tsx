// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DashboardActivity } from '@registry/solid/dashboard-activity'
import { activityFeed, incomingActivity } from '../items'

export function Example() {
  return (
    <DashboardActivity items={activityFeed} incoming={incomingActivity} />
  )
}
