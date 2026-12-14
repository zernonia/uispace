// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDashboardUptime, type DashboardUptimeElement } from '@registry/web/dashboard-uptime'
import { services, latency } from '../items'

export function mount(root: HTMLElement) {
  defineDashboardUptime()

  const el = document.createElement('us-dashboard-uptime') as DashboardUptimeElement
  const apply = () => {
    el.heading = 'Status'
    el.subheading = 'Every service, the last ninety days.'
    el.services = services
    el.latency = latency
  }
  apply()


  root.append(el)
}
