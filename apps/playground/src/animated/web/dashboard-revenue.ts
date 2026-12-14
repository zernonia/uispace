// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDashboardRevenue, type DashboardRevenueElement } from '@registry/web/dashboard-revenue'
import { log } from '../../components/web/log'
import { revenueStreams, revenueRanges } from '../items'

export function mount(root: HTMLElement) {
  defineDashboardRevenue()

  const el = document.createElement('us-dashboard-revenue') as DashboardRevenueElement
  const apply = () => {
    el.heading = 'Revenue'
    el.series = revenueStreams
    el.ranges = revenueRanges
  }
  apply()

  el.addEventListener('rangechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Showing ${e.id}`)
  })
  root.append(el)
}
