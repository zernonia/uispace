// Generated from registry/testimonials-carousel/testimonials-carousel.spec.mjs: edit the spec, then run `pnpm generate`.
// One big quote at a time, sliding in from the side you are heading; it moves on by itself and pauses while you read.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createTestimonialsCarousel, type Quote } from '@uispace/core/blocks/testimonials-carousel'

export interface TestimonialsCarouselProps {
  heading?: string
  items: Quote[]
  interval?: number

  /** Added to the root element's classes. */
  class?: string
}

export function TestimonialsCarousel(props: TestimonialsCarouselProps) {
  const controller = createTestimonialsCarousel({
    heading: props.heading,
    items: props.items,
    interval: props.interval,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.interval, (value) => controller.setInterval(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'testimonials-carousel', controller: controller, agent: {'actions':{'next':'Show the next quote.','prev':'Show the quote before.','show':'Show one quote by its index.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="testimonials-carousel" data-block="" aria-roledescription="carousel" aria-label="Testimonials" data-us="" ref={root} data-direction={state().direction} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2></header>
      </Show>
      <div data-slot="testimonials-carousel-stage" aria-live={state().live}>
        <For each={state().items} keyed={(q: any) => q.id}>
          {(q$: () => any) => (
            <div data-slot="testimonials-carousel-slide" role="group" aria-roledescription="slide" aria-label={q$().label} data-active={q$().active ? '' : undefined}>
              <blockquote><p>{q$().quote}</p></blockquote>
              <div data-slot="testimonials-carousel-author">
                <span data-slot="testimonials-carousel-avatar" aria-hidden="true">
                  <Show when={q$().avatar}>
                    <img data-slot="testimonials-carousel-image" alt="" draggable="false" decoding="async" src={q$().avatar} />
                  </Show>
                  {q$().initials}
                </span>
                <span><strong>{q$().name}</strong><span>{q$().role}</span></span>
              </div>
            </div>
          )}
        </For>
      </div>
      <div data-slot="testimonials-carousel-controls">
        <button type="button" data-slot="testimonials-carousel-arrow" aria-label="Previous quote" onClick={() => controller.prev()}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>
        </button>
        <div data-slot="testimonials-carousel-dots">
          <For each={state().items} keyed={(q: any) => q.id}>
            {(q$: () => any) => (
              <button type="button" data-slot="testimonials-carousel-dot" aria-label={q$().dot} aria-current={q$().active ? 'true' : undefined} onClick={() => controller.show(q$().n)}></button>
            )}
          </For>
        </div>
        <button type="button" data-slot="testimonials-carousel-arrow" aria-label="Next quote" onClick={() => controller.next()}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>
        </button>
      </div>
    </section>
  )
}
