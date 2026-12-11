/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DashboardGoals } from '@registry/react/dashboard-goals'
import { quarterGoals, gaugeZones } from '../items'

export function Example() {
  return (
    <DashboardGoals heading={'This quarter'} subheading={'Four goals, one score.'} goals={quarterGoals} score={78} zones={gaugeZones} />
  )
}
