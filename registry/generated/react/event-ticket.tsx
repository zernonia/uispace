'use client'
// Generated from registry/event-ticket/event-ticket.spec.mjs: edit the spec, then run `pnpm generate`.
// An event ticket with a perforated stub that tears off and swings away, a scannable-looking pattern from its code and a gentle tilt under the pointer.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createEventTicket } from '@uispace/core/event-ticket'

export interface EventTicketProps {
  event: string
  date: string
  venue: string
  seat?: string
  holder?: string
  code: string
  hue?: number
  onTear?: (event: { code: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function EventTicket(props: EventTicketProps) {
  const [controller] = useState(() => createEventTicket({ event: props.event, date: props.date, venue: props.venue, seat: props.seat, holder: props.holder, code: props.code, hue: props.hue }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onTear: props.onTear })
  })
  useEffect(() => controller.setEvent(props.event), [controller, props.event])
  useEffect(() => controller.setDate(props.date), [controller, props.date])
  useEffect(() => controller.setVenue(props.venue), [controller, props.venue])
  useEffect(() => controller.setSeat(props.seat), [controller, props.seat])
  useEffect(() => controller.setHolder(props.holder), [controller, props.holder])
  useEffect(() => controller.setCode(props.code), [controller, props.code])
  useEffect(() => controller.setHue(props.hue), [controller, props.hue])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'event-ticket', controller: controller, agent: {'actions':{'tear':'Tear the stub off the ticket.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="event-ticket" data-us="" ref={root} data-torn={state.torn ? '' : undefined} className={props.className} style={{ '--hue': state.hue } as CSSProperties}>
      <div data-slot="event-ticket-card">
        <div data-slot="event-ticket-main">
          <small data-slot="event-ticket-kicker">Admit one</small>
          <h3>{state.event}</h3>
          <dl>
            <div><dt>Date</dt><dd>{state.date}</dd></div>
            <div><dt>Venue</dt><dd>{state.venue}</dd></div>
            {state.seat ? (
              <div><dt>Seat</dt><dd>{state.seat}</dd></div>
            ) : null}
            {state.holder ? (
              <div><dt>Name</dt><dd>{state.holder}</dd></div>
            ) : null}
          </dl>
        </div>
        <div data-slot="event-ticket-stub">
          <span data-slot="event-ticket-code" aria-hidden="true">
            {state.cells.map((c) => (
              <i key={c.id} data-on={c.on ? '' : undefined}></i>
            ))}
          </span>
          <small>{state.code}</small>
        </div>
      </div>
      <button type="button" data-slot="button" data-variant="outline" data-size="sm" onClick={() => controller.tear()}>{state.action}</button>
    </div>
  )
}
