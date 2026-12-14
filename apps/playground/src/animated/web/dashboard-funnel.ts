// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDashboardFunnel, type DashboardFunnelElement } from '@registry/web/dashboard-funnel'
import { signupFunnel, signupSources } from '../items'

export function mount(root: HTMLElement) {
  defineDashboardFunnel()

  const el = document.createElement('us-dashboard-funnel') as DashboardFunnelElement
  const apply = () => {
    el.heading = 'From visit to paid'
    el.subheading = 'Where people come from, and where they leave.'
    el.steps = signupFunnel
    el.sources = signupSources
  }
  apply()


  root.append(el)
}
