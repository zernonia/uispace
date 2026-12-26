// Generated from registry/event-ticket/event-ticket.spec.mjs: edit the spec, then run `pnpm generate`.
// An event ticket with a perforated stub that tears off and swings away, a scannable-looking pattern from its code and a gentle tilt under the pointer.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function EventTicket(props: EventTicketProps) {
  const controller = createEventTicket({
    event: props.event,
    date: props.date,
    venue: props.venue,
    seat: props.seat,
    holder: props.holder,
    code: props.code,
    hue: props.hue,
    onTear: (event) => props.onTear?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.event, (value) => controller.setEvent(value))
  createEffect(() => props.date, (value) => controller.setDate(value))
  createEffect(() => props.venue, (value) => controller.setVenue(value))
  createEffect(() => props.seat, (value) => controller.setSeat(value))
  createEffect(() => props.holder, (value) => controller.setHolder(value))
  createEffect(() => props.code, (value) => controller.setCode(value))
  createEffect(() => props.hue, (value) => controller.setHue(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'event-ticket', controller: controller, agent: {'actions':{'tear':'Tear the stub off the ticket.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="event-ticket" data-us="" ref={root} data-torn={state().torn ? '' : undefined} class={props.class} style={{ '--hue': state().hue }}>
      <div data-slot="event-ticket-card">
        <div data-slot="event-ticket-main">
          <small data-slot="event-ticket-kicker">Admit one</small>
          <h3>{state().event}</h3>
          <dl>
            <div><dt>Date</dt><dd>{state().date}</dd></div>
            <div><dt>Venue</dt><dd>{state().venue}</dd></div>
            <Show when={state().seat}>
              <div><dt>Seat</dt><dd>{state().seat}</dd></div>
            </Show>
            <Show when={state().holder}>
              <div><dt>Name</dt><dd>{state().holder}</dd></div>
            </Show>
          </dl>
        </div>
        <div data-slot="event-ticket-stub">
          <span data-slot="event-ticket-code" aria-hidden="true">
            <For each={state().cells} keyed={(c: any) => c.id}>
              {(c$: () => any) => (
                <i data-on={c$().on ? '' : undefined}></i>
              )}
            </For>
          </span>
          <small>{state().code}</small>
        </div>
      </div>
      <button type="button" data-slot="button" data-variant="outline" data-size="sm" onClick={() => controller.tear()}>{state().action}</button>
    </div>
  )
}
