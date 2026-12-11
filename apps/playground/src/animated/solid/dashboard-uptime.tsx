// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DashboardUptime } from '@registry/solid/dashboard-uptime'
import { services, latency } from '../items'

export function Example() {
  return (
    <DashboardUptime heading={'Status'} subheading={'Every service, the last ninety days.'} services={services} latency={latency} />
  )
}
