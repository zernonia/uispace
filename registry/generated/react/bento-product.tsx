'use client'
// Generated from registry/bento-product/bento-product.spec.mjs: edit the spec, then run `pnpm generate`.
// A bento of product moments: each card carries a fragment of real interface — a number counting up, bars growing, a command palette typing, a list and a feed filling in — as the grid scrolls into view.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createBentoProduct, type BentoCard } from '@uispace/core/blocks/bento-product'

export interface BentoProductProps {
  eyebrow?: string
  title: string
  subtitle?: string
  cards: BentoCard[]

  /** Added to the root element's classes. */
  className?: string
}

export function BentoProduct(props: BentoProductProps) {
  const [controller] = useState(() => createBentoProduct({ eyebrow: props.eyebrow, title: props.title, subtitle: props.subtitle, cards: props.cards }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setEyebrow(props.eyebrow), [controller, props.eyebrow])
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setCards(props.cards), [controller, props.cards])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'bento-product', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="bento-product" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="bento-product-head">
        {state.eyebrow ? (
          <p data-slot="block-eyebrow">{state.eyebrow}</p>
        ) : null}
        <h2>{state.title}</h2>
        {state.subtitle ? (
          <p>{state.subtitle}</p>
        ) : null}
      </header>
      <ul data-slot="bento-product-grid">
        {state.cards.map((c) => (
          <li key={c.id} data-slot="bento-product-card" data-kind={c.kind} style={{ '--i': c.index } as CSSProperties}>
            <div data-slot="bento-product-ui" aria-hidden="true">
              {c.kind === 'metric' ? (
                <div data-slot="bento-product-metric"><b>{c.figure}</b><small>{c.caption}</small></div>
              ) : null}
              {c.kind === 'bars' ? (
                <div data-slot="bento-product-bars">
                  <div>
                    {c.bars.map((b) => (
                      <span key={b.id} data-last={b.last ? '' : undefined} style={{ '--h': b.h, '--i': b.index } as CSSProperties}></span>
                    ))}
                  </div>
                  <small>{c.caption}</small>
                </div>
              ) : null}
              {c.kind === 'command' ? (
                <div data-slot="bento-product-command">
                  <p data-slot="bento-product-query"><kbd>⌘K</kbd><span>{c.typed}</span><i></i></p>
                  <ul>
                    {c.lines.map((l) => (
                      <li key={l.id} data-slot="bento-product-line" data-tone={l.tone} style={{ '--i': l.index } as CSSProperties}>
                        <i aria-hidden="true">{l.avatar}</i>
                        <span>{l.label}</span>
                        {l.meta ? (
                          <small>{l.meta}</small>
                        ) : null}
                        <kbd>↵</kbd>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {c.kind === 'list' || c.kind === 'activity' ? (
                <ul data-slot="bento-product-list">
                  {c.lines.map((l) => (
                    <li key={l.id} data-slot="bento-product-line" data-tone={l.tone} style={{ '--i': l.index } as CSSProperties}>
                      <i aria-hidden="true">{l.avatar}</i>
                      <span>{l.label}</span>
                      {l.meta ? (
                        <small>{l.meta}</small>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <div data-slot="bento-product-copy">
              {c.eyebrow ? (
                <p data-slot="bento-product-eyebrow">{c.eyebrow}</p>
              ) : null}
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
