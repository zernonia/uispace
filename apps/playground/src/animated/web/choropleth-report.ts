// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineChoroplethReport, type ChoroplethReportElement } from '@registry/web/choropleth-report'
import { log } from '../../components/web/log'
import { worldAtlas, countryMetrics } from '../items'

export function mount(root: HTMLElement) {
  defineChoroplethReport()

  const el = document.createElement('us-choropleth-report') as ChoroplethReportElement
  const apply = () => {
    el.heading = 'Where the sales come from'
    el.subheading = 'Switch the metric: the map and the ranking follow.'
    el.geo = worldAtlas
    el.metrics = countryMetrics
  }
  apply()

  el.addEventListener('metricchange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Metric: ${e.id}`)
  })
  root.append(el)
}
