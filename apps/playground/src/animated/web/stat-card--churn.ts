// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineStatCard, type StatCardElement } from '@registry/web/stat-card'

export function mount(root: HTMLElement) {
  defineStatCard()

  const el = document.createElement('us-stat-card') as StatCardElement
  const apply = () => {
    el.label = 'Churn'
    el.value = 3.1
    el.previous = 4.2
    el.format = 'percent'
    el.points = [4.8, 4.6, 4.5, 4.2, 4.3, 3.9, 3.7, 3.4, 3.3, 3.1]
    el.better = 'down'
  }
  apply()


  root.append(el)
}
