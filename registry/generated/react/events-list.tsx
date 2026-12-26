'use client'
// Generated from registry/events-list/events-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Upcoming events by month with date tiles; chips filter online from in person, and RSVP turns to Going while the seats left count down.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createEventsList, type EventItem } from '@uispace/core/blocks/events-list'

import { Radio, RadioGroup } from '@ui-sdk/react/radio'

export interface EventsListProps {
  heading: string
  subheading?: string
  events: EventItem[]
  button?: string
  joined?: string
  onRsvp?: (event: { id: string; going: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function EventsList(props: EventsListProps) {
  const [controller] = useState(() => createEventsList({ heading: props.heading, subheading: props.subheading, events: props.events, button: props.button, joined: props.joined }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRsvp: props.onRsvp })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setEvents(props.events), [controller, props.events])
  useEffect(() => controller.setButton(props.button), [controller, props.button])
  useEffect(() => controller.setJoined(props.joined), [controller, props.joined])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'events-list', controller: controller, agent: {'actions':{'filter':'Show \'all\', \'online\' or \'person\' (in person) events.','rsvp':'RSVP to an event, or take it back: pass the event id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="events-list" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      {state.filters ? (
        <RadioGroup data-part="events-list-chips" data-variant="chips" aria-label="Where" value={state.filterPick} onValueChange={($value: any) => controller.filter($value)}>
          {state.chips.map((c) => (
            <Radio key={c.id} value={c.id}>{c.label}</Radio>
          ))}
        </RadioGroup>
      ) : null}
      <div data-slot="events-list-body">
        {state.groups.map((g) => (
          <section key={g.id} data-slot="events-list-month">
            <h3>{g.label}</h3>
            <ul>
              {g.items.map((e) => (
                <li key={e.id} data-slot="events-list-event" style={{ '--hue': e.hue, '--i': e.i } as CSSProperties}>
                  <div data-slot="events-list-date" aria-hidden="true"><small>{e.month}</small><b>{e.day}</b></div>
                  <div data-slot="events-list-what">
                    <b>{e.title}</b>
                    <small>
                      {e.month}
                      {' '}
                      {e.day}
                      {' · '}
                      {e.time}
                      {' · '}
                      <span data-online={e.online ? '' : undefined}>{e.where}</span>
                    </small>
                  </div>
                  {e.seats ? (
                    <span data-slot="events-list-seats" data-low={e.low ? '' : undefined}>{e.seats}</span>
                  ) : null}
                  <button type="button" data-slot="events-list-rsvp" aria-pressed={e.going ? 'true' : 'false'} disabled={e.full} onClick={() => controller.rsvp(e.id)}>{e.label}</button>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {state.empty ? (
          <p data-slot="events-list-empty">Nothing here yet. Check back soon.</p>
        ) : null}
      </div>
    </section>
  )
}
