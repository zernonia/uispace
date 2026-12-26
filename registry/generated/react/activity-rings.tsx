'use client'
// Generated from registry/activity-rings/activity-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// Activity rings for move, exercise and stand, a sparkline of each over the week, and the day to look at.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createActivityRings, type RingDay } from '@uispace/core/blocks/activity-rings'
import { PillTabs } from './pill-tabs'
import { RadialBarChart } from './radial-bar-chart'
import { Sparkline } from './sparkline'

export interface ActivityRingsProps {
  heading?: string
  subheading?: string
  days: RingDay[]
  day?: string
  onDayChange?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ActivityRings(props: ActivityRingsProps) {
  const [controller] = useState(() => createActivityRings({ heading: props.heading, subheading: props.subheading, days: props.days, day: props.day }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onDayChange: props.onDayChange })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setDays(props.days), [controller, props.days])
  useEffect(() => controller.setDay(props.day), [controller, props.day])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'activity-rings', controller: controller, agent: {'actions':{'pick':'Look at one day: pass its id from state.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="activity-rings" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <PillTabs items={state.tabs} value={state.dayId} onChange={($event) => controller.pick($event.item.id)} />
      <div data-slot="activity-rings-grid">
        <article data-slot="block-panel" data-panel="rings">
          <header data-slot="block-panel-head"><h3>Today</h3></header>
          <RadialBarChart data={state.rings} label={state.closed} />
        </article>
        <ul data-slot="activity-rings-trends">
          {state.trends.map((t) => (
            <li key={t.id}>
              <div><b>{t.label}</b><small>{t.text}</small></div>
              <Sparkline data={t.data} label={t.label} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
