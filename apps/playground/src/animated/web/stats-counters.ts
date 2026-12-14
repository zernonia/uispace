// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineStatsCounters, type StatsCountersElement } from '@registry/web/stats-counters'
import { statList } from '../items'

export function mount(root: HTMLElement) {
  defineStatsCounters()

  const el = document.createElement('us-stats-counters') as StatsCountersElement
  const apply = () => {
    el.heading = 'Numbers that matter'
    el.subtitle = 'What teams see in their first quarter.'
    el.items = statList
  }
  apply()


  root.append(el)
}
