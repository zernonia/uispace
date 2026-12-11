/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DashboardFunnel } from '@registry/react/dashboard-funnel'
import { signupFunnel, signupSources } from '../items'

export function Example() {
  return (
    <DashboardFunnel heading={'From visit to paid'} subheading={'Where people come from, and where they leave.'} steps={signupFunnel} sources={signupSources} />
  )
}
