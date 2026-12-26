'use client'
// Generated from registry/calendar-planner/calendar-planner.spec.mjs: edit the spec, then run `pnpm generate`.
// A planner: a week calendar beside the day’s agenda; picking a day shows its events.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createCalendarPlanner, type AgendaEvent } from '@uispace/core/blocks/calendar-planner'
import { MiniCalendar } from './mini-calendar'
import { Agenda } from './agenda'

export interface CalendarPlannerProps {
  heading?: string
  subheading?: string
  days: Record<string, AgendaEvent[]>
  value?: string
  from?: number
  to?: number
  onSelect?: (event: { date: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function CalendarPlanner(props: CalendarPlannerProps) {
  const [controller] = useState(() => createCalendarPlanner({ heading: props.heading, subheading: props.subheading, days: props.days, value: props.value, from: props.from, to: props.to }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setDays(props.days), [controller, props.days])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setFrom(props.from), [controller, props.from])
  useEffect(() => controller.setTo(props.to), [controller, props.to])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'calendar-planner', controller: controller, agent: {'actions':{'pick':'Show a day’s events: pass the date as YYYY-MM-DD.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="calendar-planner" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="calendar-planner-grid">
        <article data-slot="block-panel" data-panel="calendar">
          <header data-slot="block-panel-head"><h3>This week</h3></header>
          <MiniCalendar value={state.value} onValueChange={($event) => controller.pick($event.value)} />
          <ul data-slot="calendar-planner-busy">
            {state.busy.map((d) => (
              <li key={d.id}>
                <button type="button" aria-current={d.on ? 'date' : undefined} onClick={() => controller.pick(d.id)}>{d.label}<b>{d.count}</b></button>
              </li>
            ))}
          </ul>
        </article>
        <Agenda events={state.events} day={state.day} from={state.from} to={state.to} />
      </div>
    </section>
  )
}
