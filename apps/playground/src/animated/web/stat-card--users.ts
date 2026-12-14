// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineStatCard, type StatCardElement } from '@registry/web/stat-card'

export function mount(root: HTMLElement) {
  defineStatCard()

  const el = document.createElement('us-stat-card') as StatCardElement
  const apply = () => {
    el.label = 'Active users'
    el.value = 12840
    el.previous = 13310
    el.format = 'number'
    el.points = [13.4, 13.6, 13.3, 13.1, 13.2, 12.9, 12.8]
    el.period = 'vs last week'
  }
  apply()


  root.append(el)
}
