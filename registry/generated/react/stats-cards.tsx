'use client'
// Generated from registry/stats-cards/stats-cards.spec.mjs: edit the spec, then run `pnpm generate`.
// Stat cards whose numbers count up as they come into view, with a sparkline that draws itself and the change in a coloured pill.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createStatsCards, type StatCard } from '@uispace/core/blocks/stats-cards'

export interface StatsCardsProps {
  heading?: string
  items: StatCard[]

  /** Added to the root element's classes. */
  className?: string
}

export function StatsCards(props: StatsCardsProps) {
  const [controller] = useState(() => createStatsCards({ heading: props.heading, items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'stats-cards', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="stats-cards" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2></header>
      ) : null}
      <ul data-slot="stats-cards-list">
        {state.items.map((c) => (
          <li key={c.id} data-slot="stats-cards-card" style={{ '--i': c.index } as CSSProperties}>
            <p data-slot="stats-cards-label">{c.label}</p>
            <p data-slot="stats-cards-value">
              <span data-slot="sr-only">{c.final}</span>
              <span aria-hidden="true">{c.text}</span>
            </p>
            <p data-slot="stats-cards-delta" data-up={c.up ? '' : undefined}>
              <span aria-hidden="true">{c.delta}</span>
              <span data-slot="sr-only">{c.deltaLabel}</span>
            </p>
            <svg data-slot="stats-cards-spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
              <path data-slot="stats-cards-area" d={c.area}></path>
              <path data-slot="stats-cards-line" d={c.path}></path>
            </svg>
          </li>
        ))}
      </ul>
    </section>
  )
}
