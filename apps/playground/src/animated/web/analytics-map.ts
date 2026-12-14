// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAnalyticsMap, type AnalyticsMapElement } from '@registry/web/analytics-map'
import { log } from '../../components/web/log'
import { worldLand, liveVisitors, visitorCountries, visitorDevices, visitorFigures } from '../items'

export function mount(root: HTMLElement) {
  defineAnalyticsMap()

  const el = document.createElement('us-analytics-map') as AnalyticsMapElement
  const apply = () => {
    el.heading = 'Who’s on the site'
    el.subheading = 'Live visitors, where they are and what they use.'
    el.geo = worldLand
    el.visitors = liveVisitors
    el.countries = visitorCountries
    el.devices = visitorDevices
    el.figures = visitorFigures
  }
  apply()

  el.addEventListener('visit', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Visitor in ${e.id}`)
  })
  root.append(el)
}
