'use client'
// Generated from registry/product-reviews/product-reviews.spec.mjs: edit the spec, then run `pnpm generate`.
// Product reviews: the rating summary (pick a row of stars to filter) beside the reviews.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createProductReviews, type ReviewItem } from '@uispace/core/blocks/product-reviews'
import { RatingSummary } from './rating-summary'

export interface ProductReviewsProps {
  heading?: string
  subheading?: string
  reviews: ReviewItem[]
  onFilter?: (event: { stars: number | null }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ProductReviews(props: ProductReviewsProps) {
  const [controller] = useState(() => createProductReviews({ heading: props.heading, subheading: props.subheading, reviews: props.reviews }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onFilter: props.onFilter })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setReviews(props.reviews), [controller, props.reviews])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'product-reviews', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5); null shows every review.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="product-reviews" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="product-reviews-grid">
        <RatingSummary counts={state.counts} onFilter={($event) => controller.filter($event.stars)} />
        <div data-slot="product-reviews-list">
          <p data-slot="block-note" aria-live="polite">{state.filterText}</p>
          <ul>
            {state.shown.map((r) => (
              <li key={r.id} data-slot="product-reviews-item">
                <header>
                  <span data-slot="social-post-avatar" aria-hidden="true">
                    {r.avatar ? (
                      <img alt="" decoding="async" src={r.avatar} />
                    ) : null}
                    {r.initials}
                  </span>
                  <div><b>{r.name}</b><small>{r.date}</small></div>
                  <span data-slot="product-reviews-stars" role="img" aria-label={r.starsLabel}>{r.stars}</span>
                </header>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
          {state.empty ? (
            <p data-slot="block-note">No reviews with that rating yet.</p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
