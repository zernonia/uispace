// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineReviewsSummary, type ReviewsSummaryElement } from '@registry/web/reviews-summary'
import { log } from '../../components/web/log'
import { productReviews } from '../items'

export function mount(root: HTMLElement) {
  defineReviewsSummary()

  const el = document.createElement('us-reviews-summary') as ReviewsSummaryElement
  const apply = () => {
    el.reviews = productReviews
  }
  apply()

  el.addEventListener('helpful', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Helpful: ${e.id}`)
  })
  root.append(el)
}
