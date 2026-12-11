/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DashboardContributions } from '@registry/react/dashboard-contributions'
import { activity, languages } from '../items'

export function Example() {
  return (
    <DashboardContributions heading={'Contributions'} subheading={'Every day you shipped something.'} days={activity} languages={languages} />
  )
}
