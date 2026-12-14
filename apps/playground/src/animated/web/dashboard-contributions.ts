// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDashboardContributions, type DashboardContributionsElement } from '@registry/web/dashboard-contributions'
import { activity, languages } from '../items'

export function mount(root: HTMLElement) {
  defineDashboardContributions()

  const el = document.createElement('us-dashboard-contributions') as DashboardContributionsElement
  const apply = () => {
    el.heading = 'Contributions'
    el.subheading = 'Every day you shipped something.'
    el.days = activity
    el.languages = languages
  }
  apply()


  root.append(el)
}
