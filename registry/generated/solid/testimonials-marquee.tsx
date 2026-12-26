// Generated from registry/testimonials-marquee/testimonials-marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// Testimonials in two rows drifting in opposite directions; hovering a row eases it to a stop so a quote can be read.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createTestimonialsMarquee, type Testimonial } from '@uispace/core/blocks/testimonials-marquee'

export interface TestimonialsMarqueeProps {
  title: string
  items: Testimonial[]

  /** Added to the root element's classes. */
  class?: string
}

export function TestimonialsMarquee(props: TestimonialsMarqueeProps) {
  const controller = createTestimonialsMarquee({
    title: props.title,
    items: props.items,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'testimonials-marquee', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="testimonials-marquee" data-block="" data-us="" ref={root} class={props.class}>
      <header data-slot="block-head"><h2>{state().title}</h2></header>
      <For each={state().rows} keyed={(row: any) => row.id}>
        {(row$: () => any) => (
          <div data-slot="testimonials-marquee-row" data-row={row$().id}>
            <ul data-slot="testimonials-marquee-track">
              <For each={row$().cards} keyed={(t: any) => t.key}>
                {(t$: () => any) => (
                  <li data-slot="testimonials-marquee-card" aria-hidden={t$().copy ? 'true' : undefined}>
                    <blockquote>{t$().quote}</blockquote>
                    <footer>
                      <span data-slot="testimonials-marquee-avatar" aria-hidden="true">
                        <Show when={t$().avatar}>
                          <img data-slot="testimonials-marquee-image" alt="" draggable="false" decoding="async" src={t$().avatar} />
                        </Show>
                        {t$().initials}
                      </span>
                      <span><b>{t$().name}</b><small>{t$().role}</small></span>
                    </footer>
                  </li>
                )}
              </For>
            </ul>
          </div>
        )}
      </For>
    </section>
  )
}
