// Generated from registry/reviews-summary/reviews-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// Product reviews: the average and a bar per star count that grow in and filter the reviews when chosen, each review with a Helpful count.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createReviewsSummary, type Review } from '@uispace/core/blocks/reviews-summary'

export interface ReviewsSummaryProps {
  heading?: string
  reviews: Review[]
  onHelpful?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ReviewsSummary(props: ReviewsSummaryProps) {
  const controller = createReviewsSummary({
    heading: props.heading,
    reviews: props.reviews,
    onHelpful: (event) => props.onHelpful?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.reviews, (value) => controller.setReviews(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'reviews-summary', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5). The same number again shows every review.','helpful':'Mark a review helpful: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="reviews-summary" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <aside data-slot="reviews-summary-side">
        <h2>{state().heading}</h2>
        <p data-slot="reviews-summary-avg">
          <b>{state().avg}</b>
          <span data-slot="reviews-summary-stars" role="img" aria-label={state().starsLabel} style={{ '--fill': state().fill }}></span>
          <small>{state().total}</small>
        </p>
        <ul data-slot="reviews-summary-bars">
          <For each={state().bars} keyed={(b: any) => b.id}>
            {(b$: () => any) => (
              <li>
                <button type="button" aria-pressed={b$().on ? 'true' : 'false'} onClick={() => controller.filter(b$().s)} style={{ '--pct': b$().pct, '--i': b$().i }}>
                  <span aria-hidden="true">{b$().s}{' ★'}</span>
                  <i aria-hidden="true"></i>
                  <small aria-hidden="true">{b$().n}</small>
                  <span data-slot="sr-only">{b$().label}</span>
                </button>
              </li>
            )}
          </For>
        </ul>
      </aside>
      <ul data-slot="reviews-summary-list" aria-live="polite">
        <For each={state().reviews} keyed={(r: any) => r.id}>
          {(r$: () => any) => (
            <li data-slot="reviews-summary-review" style={{ '--i': r$().i }}>
              <p data-slot="reviews-summary-head">
                <span data-slot="reviews-summary-stars" role="img" aria-label={r$().starsLabel} style={{ '--fill': r$().stars }}></span>
                <b>{r$().title}</b>
              </p>
              <p>{r$().text}</p>
              <p data-slot="reviews-summary-meta">
                <span>
                  {r$().author}
                  {' · '}
                  {r$().date}
                  <Show when={r$().verified}>
                    <em>Verified</em>
                  </Show>
                </span>
                <button type="button" aria-pressed={r$().helped ? 'true' : 'false'} onClick={() => controller.helpful(r$().id)}>{r$().count}</button>
              </p>
            </li>
          )}
        </For>
      </ul>
    </section>
  )
}
