// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineProductReviews, type ProductReviewsElement } from '@registry/web/product-reviews'
import { log } from '../../components/web/log'
import { reviewItems } from '../items'

export function mount(root: HTMLElement) {
  defineProductReviews()

  const el = document.createElement('us-product-reviews') as ProductReviewsElement
  const apply = () => {
    el.heading = 'What people say'
    el.subheading = 'Tap a row of stars to read just those.'
    el.reviews = reviewItems
  }
  apply()

  el.addEventListener('filter', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.stars ? `${e.stars} stars` : 'All reviews')
  })
  root.append(el)
}
