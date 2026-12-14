// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRatingSummary, type RatingSummaryElement } from '@registry/web/rating-summary'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineRatingSummary()

  const el = document.createElement('us-rating-summary') as RatingSummaryElement
  const apply = () => {
    el.counts = [3, 1, 0, 0, 1]
    el.label = '5 reviews'
  }
  apply()

  el.addEventListener('filter', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.stars ? `Showing ${e.stars}-star reviews` : 'Showing every review')
  })
  root.append(el)
}
