// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineStatsCards, type StatsCardsElement } from '@registry/web/stats-cards'
import { statCards } from '../items'

export function mount(root: HTMLElement) {
  defineStatsCards()

  const el = document.createElement('us-stats-cards') as StatsCardsElement
  const apply = () => {
    el.items = statCards
  }
  apply()


  root.append(el)
}
