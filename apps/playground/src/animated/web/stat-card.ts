// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineStatCard, type StatCardElement } from '@registry/web/stat-card'

export function mount(root: HTMLElement) {
  defineStatCard()

  const el = document.createElement('us-stat-card') as StatCardElement
  const apply = () => {
    el.label = 'Monthly revenue'
    el.value = 48210
    el.previous = 42380
    el.format = 'currency'
    el.points = [31, 34, 33, 38, 36, 41, 39, 44, 43, 48]
  }
  apply()


  root.append(el)
}
