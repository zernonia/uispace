// Generated from registry/testimonials-grid/testimonials-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A wall of reviews in staggered columns, each with its stars; a button brings in the rest, rising into place one by one.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createTestimonialsGrid, type Review } from '@uispace/core/blocks/testimonials-grid'

export interface TestimonialsGridProps {
  title: string
  subtitle?: string
  items: Review[]
  limit?: number

  /** Added to the root element's classes. */
  class?: string
}

export function TestimonialsGrid(props: TestimonialsGridProps) {
  const controller = createTestimonialsGrid({
    title: props.title,
    subtitle: props.subtitle,
    items: props.items,
    limit: props.limit,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.limit, (value) => controller.setLimit(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'testimonials-grid', controller: controller, agent: {'actions':{'showAll':'Show the rest of the reviews.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="testimonials-grid" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="block-head"><h2>{state().title}</h2><p>{state().subtitle}</p></header>
      <div data-slot="testimonials-grid-wall">
        <For each={state().cards} keyed={(c: any) => c.id}>
          {(c$: () => any) => (
            <figure data-slot="testimonials-grid-card" style={{ '--i': c$().index }}>
              <p data-slot="testimonials-grid-stars">
                <span aria-hidden="true">{c$().stars}</span>
                <span data-slot="sr-only">{c$().rated}</span>
              </p>
              <blockquote><p>{c$().quote}</p></blockquote>
              <figcaption>
                <span data-slot="testimonials-grid-avatar" aria-hidden="true">
                  <Show when={c$().avatar}>
                    <img data-slot="testimonials-grid-image" alt="" draggable="false" decoding="async" src={c$().avatar} />
                  </Show>
                  {c$().initials}
                </span>
                <span><strong>{c$().name}</strong><span>{c$().role}</span></span>
              </figcaption>
            </figure>
          )}
        </For>
      </div>
      <Show when={state().more}>
        <div data-slot="testimonials-grid-more">
          <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.showAll()}>{state().rest}</button>
        </div>
      </Show>
    </section>
  )
}
