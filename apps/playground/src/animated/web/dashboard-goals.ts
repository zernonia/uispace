// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDashboardGoals, type DashboardGoalsElement } from '@registry/web/dashboard-goals'
import { quarterGoals, gaugeZones } from '../items'

export function mount(root: HTMLElement) {
  defineDashboardGoals()

  const el = document.createElement('us-dashboard-goals') as DashboardGoalsElement
  const apply = () => {
    el.heading = 'This quarter'
    el.subheading = 'Four goals, one score.'
    el.goals = quarterGoals
    el.score = 78
    el.zones = gaugeZones
  }
  apply()


  root.append(el)
}
