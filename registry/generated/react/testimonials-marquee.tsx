'use client'
// Generated from registry/testimonials-marquee/testimonials-marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// Testimonials in two rows drifting in opposite directions; hovering a row eases it to a stop so a quote can be read.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createTestimonialsMarquee, type Testimonial } from '@uispace/core/blocks/testimonials-marquee'

export interface TestimonialsMarqueeProps {
  title: string
  items: Testimonial[]

  /** Added to the root element's classes. */
  className?: string
}

export function TestimonialsMarquee(props: TestimonialsMarqueeProps) {
  const [controller] = useState(() => createTestimonialsMarquee({ title: props.title, items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'testimonials-marquee', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="testimonials-marquee" data-block="" data-us="" ref={root} className={props.className}>
      <header data-slot="block-head"><h2>{state.title}</h2></header>
      {state.rows.map((row) => (
        <div key={row.id} data-slot="testimonials-marquee-row" data-row={row.id}>
          <ul data-slot="testimonials-marquee-track">
            {row.cards.map((t) => (
              <li key={t.key} data-slot="testimonials-marquee-card" aria-hidden={t.copy ? 'true' : undefined}>
                <blockquote>{t.quote}</blockquote>
                <footer>
                  <span data-slot="testimonials-marquee-avatar" aria-hidden="true">
                    {t.avatar ? (
                      <img data-slot="testimonials-marquee-image" alt="" draggable="false" decoding="async" src={t.avatar} />
                    ) : null}
                    {t.initials}
                  </span>
                  <span><b>{t.name}</b><small>{t.role}</small></span>
                </footer>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
