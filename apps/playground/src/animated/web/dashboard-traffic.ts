// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDashboardTraffic, type DashboardTrafficElement } from '@registry/web/dashboard-traffic'
import { deviceSeries, weekDays, trafficLists } from '../items'

export function mount(root: HTMLElement) {
  defineDashboardTraffic()

  const el = document.createElement('us-dashboard-traffic') as DashboardTrafficElement
  const apply = () => {
    el.heading = 'Visitors'
    el.subtitle = 'last 7 days'
    el.series = deviceSeries
    el.days = weekDays
    el.lists = trafficLists
  }
  apply()


  root.append(el)
}
