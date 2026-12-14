// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDashboardActivity, type DashboardActivityElement } from '@registry/web/dashboard-activity'
import { activityFeed, incomingActivity } from '../items'

export function mount(root: HTMLElement) {
  defineDashboardActivity()

  const el = document.createElement('us-dashboard-activity') as DashboardActivityElement
  const apply = () => {
    el.items = activityFeed
    el.incoming = incomingActivity
  }
  apply()


  root.append(el)
}
