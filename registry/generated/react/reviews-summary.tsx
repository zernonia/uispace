'use client'
// Generated from registry/reviews-summary/reviews-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// Product reviews: the average and a bar per star count that grow in and filter the reviews when chosen, each review with a Helpful count.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createReviewsSummary, type Review } from '@uispace/core/blocks/reviews-summary'

export interface ReviewsSummaryProps {
  heading?: string
  reviews: Review[]
  onHelpful?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ReviewsSummary(props: ReviewsSummaryProps) {
  const [controller] = useState(() => createReviewsSummary({ heading: props.heading, reviews: props.reviews }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onHelpful: props.onHelpful })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setReviews(props.reviews), [controller, props.reviews])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'reviews-summary', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5). The same number again shows every review.','helpful':'Mark a review helpful: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="reviews-summary" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <aside data-slot="reviews-summary-side">
        <h2>{state.heading}</h2>
        <p data-slot="reviews-summary-avg">
          <b>{state.avg}</b>
          <span data-slot="reviews-summary-stars" role="img" aria-label={state.starsLabel} style={{ '--fill': state.fill } as CSSProperties}></span>
          <small>{state.total}</small>
        </p>
        <ul data-slot="reviews-summary-bars">
          {state.bars.map((b) => (
            <li key={b.id}>
              <button type="button" aria-pressed={b.on ? 'true' : 'false'} onClick={() => controller.filter(b.s)} style={{ '--pct': b.pct, '--i': b.i } as CSSProperties}>
                <span aria-hidden="true">{b.s}{' ★'}</span>
                <i aria-hidden="true"></i>
                <small aria-hidden="true">{b.n}</small>
                <span data-slot="sr-only">{b.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <ul data-slot="reviews-summary-list" aria-live="polite">
        {state.reviews.map((r) => (
          <li key={r.id} data-slot="reviews-summary-review" style={{ '--i': r.i } as CSSProperties}>
            <p data-slot="reviews-summary-head">
              <span data-slot="reviews-summary-stars" role="img" aria-label={r.starsLabel} style={{ '--fill': r.stars } as CSSProperties}></span>
              <b>{r.title}</b>
            </p>
            <p>{r.text}</p>
            <p data-slot="reviews-summary-meta">
              <span>
                {r.author}
                {' · '}
                {r.date}
                {r.verified ? (
                  <em>Verified</em>
                ) : null}
              </span>
              <button type="button" aria-pressed={r.helped ? 'true' : 'false'} onClick={() => controller.helpful(r.id)}>{r.count}</button>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
