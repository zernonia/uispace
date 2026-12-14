// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAnalyticsCard, type AnalyticsCardElement } from '@registry/web/analytics-card'
import { worldLand, liveVisitors } from '../items'

export function mount(root: HTMLElement) {
  defineAnalyticsCard()

  const el = document.createElement('us-analytics-card') as AnalyticsCardElement
  const apply = () => {
    el.label = 'Active users'
    el.value = 12480
    el.previous = 11206
    el.period = 'last week'
    el.geo = worldLand
    el.points = liveVisitors
  }
  apply()


  root.append(el)
}
