// Generated from registry/product-reviews/product-reviews.spec.mjs: edit the spec, then run `pnpm generate`.
// Product reviews: the rating summary (pick a row of stars to filter) beside the reviews.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createProductReviews, type ReviewItem } from '@uispace/core/blocks/product-reviews'
import { RatingSummary } from './rating-summary'

export interface ProductReviewsProps {
  heading?: string
  subheading?: string
  reviews: ReviewItem[]
  onFilter?: (event: { stars: number | null }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ProductReviews(props: ProductReviewsProps) {
  const controller = createProductReviews({
    heading: props.heading,
    subheading: props.subheading,
    reviews: props.reviews,
    onFilter: (event) => props.onFilter?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.reviews, (value) => controller.setReviews(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'product-reviews', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5); null shows every review.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="product-reviews" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="product-reviews-grid">
        <RatingSummary counts={state().counts} onFilter={($event) => controller.filter($event.stars)} />
        <div data-slot="product-reviews-list">
          <p data-slot="block-note" aria-live="polite">{state().filterText}</p>
          <ul>
            <For each={state().shown} keyed={(r: any) => r.id}>
              {(r$: () => any) => (
                <li data-slot="product-reviews-item">
                  <header>
                    <span data-slot="social-post-avatar" aria-hidden="true">
                      <Show when={r$().avatar}>
                        <img alt="" decoding="async" src={r$().avatar} />
                      </Show>
                      {r$().initials}
                    </span>
                    <div><b>{r$().name}</b><small>{r$().date}</small></div>
                    <span data-slot="product-reviews-stars" role="img" aria-label={r$().starsLabel}>{r$().stars}</span>
                  </header>
                  <h3>{r$().title}</h3>
                  <p>{r$().text}</p>
                </li>
              )}
            </For>
          </ul>
          <Show when={state().empty}>
            <p data-slot="block-note">No reviews with that rating yet.</p>
          </Show>
        </div>
      </div>
    </section>
  )
}
