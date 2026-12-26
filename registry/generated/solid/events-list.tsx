// Generated from registry/events-list/events-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Upcoming events by month with date tiles; chips filter online from in person, and RSVP turns to Going while the seats left count down.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createEventsList, type EventItem } from '@uispace/core/blocks/events-list'

import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

export interface EventsListProps {
  heading: string
  subheading?: string
  events: EventItem[]
  button?: string
  joined?: string
  onRsvp?: (event: { id: string; going: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function EventsList(props: EventsListProps) {
  const controller = createEventsList({
    heading: props.heading,
    subheading: props.subheading,
    events: props.events,
    button: props.button,
    joined: props.joined,
    onRsvp: (event) => props.onRsvp?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.events, (value) => controller.setEvents(value))
  createEffect(() => props.button, (value) => controller.setButton(value))
  createEffect(() => props.joined, (value) => controller.setJoined(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'events-list', controller: controller, agent: {'actions':{'filter':'Show \'all\', \'online\' or \'person\' (in person) events.','rsvp':'RSVP to an event, or take it back: pass the event id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="events-list" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      <Show when={state().filters}>
        <RadioGroup data-part="events-list-chips" data-variant="chips" aria-label="Where" value={state().filterPick} onValueChange={($value: any) => controller.filter($value)}>
          <For each={state().chips} keyed={(c: any) => c.id}>
            {(c$: () => any) => (
              <Radio value={c$().id}>{c$().label}</Radio>
            )}
          </For>
        </RadioGroup>
      </Show>
      <div data-slot="events-list-body">
        <For each={state().groups} keyed={(g: any) => g.id}>
          {(g$: () => any) => (
            <section data-slot="events-list-month">
              <h3>{g$().label}</h3>
              <ul>
                <For each={g$().items} keyed={(e: any) => e.id}>
                  {(e$: () => any) => (
                    <li data-slot="events-list-event" style={{ '--hue': e$().hue, '--i': e$().i }}>
                      <div data-slot="events-list-date" aria-hidden="true"><small>{e$().month}</small><b>{e$().day}</b></div>
                      <div data-slot="events-list-what">
                        <b>{e$().title}</b>
                        <small>
                          {e$().month}
                          {' '}
                          {e$().day}
                          {' · '}
                          {e$().time}
                          {' · '}
                          <span data-online={e$().online ? '' : undefined}>{e$().where}</span>
                        </small>
                      </div>
                      <Show when={e$().seats}>
                        <span data-slot="events-list-seats" data-low={e$().low ? '' : undefined}>{e$().seats}</span>
                      </Show>
                      <button type="button" data-slot="events-list-rsvp" aria-pressed={e$().going ? 'true' : 'false'} disabled={e$().full} onClick={() => controller.rsvp(e$().id)}>{e$().label}</button>
                    </li>
                  )}
                </For>
              </ul>
            </section>
          )}
        </For>
        <Show when={state().empty}>
          <p data-slot="events-list-empty">Nothing here yet. Check back soon.</p>
        </Show>
      </div>
    </section>
  )
}
