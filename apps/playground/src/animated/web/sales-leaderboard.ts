// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSalesLeaderboard, type SalesLeaderboardElement } from '@registry/web/sales-leaderboard'
import { log } from '../../components/web/log'
import { salesReps, salesPeriods } from '../items'

export function mount(root: HTMLElement) {
  defineSalesLeaderboard()

  const el = document.createElement('us-sales-leaderboard') as SalesLeaderboardElement
  const apply = () => {
    el.heading = 'Leaderboard'
    el.subheading = 'Who closed the most.'
    el.reps = salesReps
    el.periods = salesPeriods
  }
  apply()

  el.addEventListener('periodchange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Period ${e.id}`)
  })
  root.append(el)
}
