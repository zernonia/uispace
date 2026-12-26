'use client'
// Generated from registry/agenda/agenda.spec.mjs: edit the spec, then run `pnpm generate`.
// A day agenda: events placed on an hour grid by their times, a line for now, and the chosen event lifted with its details.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createAgenda, type AgendaEvent } from '@uispace/core/agenda'

export interface AgendaProps {
  events: AgendaEvent[]
  day?: string
  from?: number
  to?: number
  now?: string
  onSelect?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function Agenda(props: AgendaProps) {
  const [controller] = useState(() => createAgenda({ events: props.events, day: props.day, from: props.from, to: props.to, now: props.now }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setEvents(props.events), [controller, props.events])
  useEffect(() => controller.setDay(props.day), [controller, props.day])
  useEffect(() => controller.setFrom(props.from), [controller, props.from])
  useEffect(() => controller.setTo(props.to), [controller, props.to])
  useEffect(() => controller.setNow(props.now), [controller, props.now])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'agenda', controller: controller, agent: {'actions':{'select':'Lift an event to show its details: pass the event id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="agenda" data-us="" ref={root} className={props.className}>
      <header data-slot="agenda-head"><h3>{state.day}</h3><small>{state.count}</small></header>
      <div data-slot="agenda-grid">
        {state.hours.map((h) => (
          <span key={h.id} data-slot="agenda-hour" style={{ '--top': h.top } as CSSProperties}>{h.label}</span>
        ))}
        {state.hasNow ? (
          <span data-slot="agenda-now" aria-hidden="true" style={{ '--top': state.now } as CSSProperties}><i>{state.nowLabel}</i></span>
        ) : null}
        {state.events.map((e) => (
          <button key={e.id} type="button" data-slot="agenda-event" data-tone={e.tone} aria-pressed={e.on ? 'true' : 'false'} onClick={() => controller.select(e.id)} style={{ '--top': e.top, '--h': e.height, '--i': e.i } as CSSProperties}>
            <b>{e.title}</b>
            <small>
              {e.time}
              {e.where ? (
                <>
                  {' · '}
                  {e.where}
                </>
              ) : null}
            </small>
          </button>
        ))}
      </div>
    </section>
  )
}
