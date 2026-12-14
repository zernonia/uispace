// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDashboardOverview, type DashboardOverviewElement } from '@registry/web/dashboard-overview'
import { log } from '../../components/web/log'
import { overviewRanges } from '../items'

export function mount(root: HTMLElement) {
  defineDashboardOverview()

  const el = document.createElement('us-dashboard-overview') as DashboardOverviewElement
  const apply = () => {
    el.heading = 'Your numbers at a glance'
    el.subheading = 'Switch the range: every card and chart follows.'
    el.ranges = overviewRanges
  }
  apply()

  el.addEventListener('rangechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Range: ${e.range}`)
  })
  root.append(el)
}
