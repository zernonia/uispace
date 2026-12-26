'use client'
// Generated from registry/testimonials-grid/testimonials-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A wall of reviews in staggered columns, each with its stars; a button brings in the rest, rising into place one by one.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createTestimonialsGrid, type Review } from '@uispace/core/blocks/testimonials-grid'

export interface TestimonialsGridProps {
  title: string
  subtitle?: string
  items: Review[]
  limit?: number

  /** Added to the root element's classes. */
  className?: string
}

export function TestimonialsGrid(props: TestimonialsGridProps) {
  const [controller] = useState(() => createTestimonialsGrid({ title: props.title, subtitle: props.subtitle, items: props.items, limit: props.limit }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setLimit(props.limit), [controller, props.limit])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'testimonials-grid', controller: controller, agent: {'actions':{'showAll':'Show the rest of the reviews.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="testimonials-grid" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
      <div data-slot="testimonials-grid-wall">
        {state.cards.map((c) => (
          <figure key={c.id} data-slot="testimonials-grid-card" style={{ '--i': c.index } as CSSProperties}>
            <p data-slot="testimonials-grid-stars">
              <span aria-hidden="true">{c.stars}</span>
              <span data-slot="sr-only">{c.rated}</span>
            </p>
            <blockquote><p>{c.quote}</p></blockquote>
            <figcaption>
              <span data-slot="testimonials-grid-avatar" aria-hidden="true">
                {c.avatar ? (
                  <img data-slot="testimonials-grid-image" alt="" draggable="false" decoding="async" src={c.avatar} />
                ) : null}
                {c.initials}
              </span>
              <span><strong>{c.name}</strong><span>{c.role}</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
      {state.more ? (
        <div data-slot="testimonials-grid-more">
          <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.showAll()}>{state.rest}</button>
        </div>
      ) : null}
    </section>
  )
}
