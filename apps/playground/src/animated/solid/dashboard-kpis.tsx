// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DashboardKpis } from '@registry/solid/dashboard-kpis'
import { kpis } from '../items'

export function Example() {
  return (
    <DashboardKpis items={kpis} />
  )
}
