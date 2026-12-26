'use client'
// Generated from registry/stats-counters/stats-counters.spec.mjs: edit the spec, then run `pnpm generate`.
// Big numbers that count up from zero when the section scrolls into view, each with a label.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createStatsCounters, type Stat } from '@uispace/core/blocks/stats-counters'

export interface StatsCountersProps {
  heading?: string
  subtitle?: string
  items: Stat[]

  /** Added to the root element's classes. */
  className?: string
}

export function StatsCounters(props: StatsCountersProps) {
  const [controller] = useState(() => createStatsCounters({ heading: props.heading, subtitle: props.subtitle, items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'stats-counters', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="stats-counters" data-block="" data-us="" ref={root} className={props.className}>
      <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subtitle}</p></header>
      <dl data-slot="stats-counters-list">
        {state.items.map((s) => (
          <div key={s.id} data-slot="stats-counters-item">
            <dt>{s.label}</dt>
            <dd>
              <span data-slot="sr-only">{s.final}</span>
              <span aria-hidden="true">{s.text}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
