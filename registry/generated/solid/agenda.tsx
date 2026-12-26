// Generated from registry/agenda/agenda.spec.mjs: edit the spec, then run `pnpm generate`.
// A day agenda: events placed on an hour grid by their times, a line for now, and the chosen event lifted with its details.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createAgenda, type AgendaEvent } from '@uispace/core/agenda'

export interface AgendaProps {
  events: AgendaEvent[]
  day?: string
  from?: number
  to?: number
  now?: string
  onSelect?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function Agenda(props: AgendaProps) {
  const controller = createAgenda({
    events: props.events,
    day: props.day,
    from: props.from,
    to: props.to,
    now: props.now,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.events, (value) => controller.setEvents(value))
  createEffect(() => props.day, (value) => controller.setDay(value))
  createEffect(() => props.from, (value) => controller.setFrom(value))
  createEffect(() => props.to, (value) => controller.setTo(value))
  createEffect(() => props.now, (value) => controller.setNow(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'agenda', controller: controller, agent: {'actions':{'select':'Lift an event to show its details: pass the event id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="agenda" data-us="" ref={root} class={props.class}>
      <header data-slot="agenda-head"><h3>{state().day}</h3><small>{state().count}</small></header>
      <div data-slot="agenda-grid">
        <For each={state().hours} keyed={(h: any) => h.id}>
          {(h$: () => any) => (
            <span data-slot="agenda-hour" style={{ '--top': h$().top }}>{h$().label}</span>
          )}
        </For>
        <Show when={state().hasNow}>
          <span data-slot="agenda-now" aria-hidden="true" style={{ '--top': state().now }}><i>{state().nowLabel}</i></span>
        </Show>
        <For each={state().events} keyed={(e: any) => e.id}>
          {(e$: () => any) => (
            <button type="button" data-slot="agenda-event" data-tone={e$().tone} aria-pressed={e$().on ? 'true' : 'false'} onClick={() => controller.select(e$().id)} style={{ '--top': e$().top, '--h': e$().height, '--i': e$().i }}>
              <b>{e$().title}</b>
              <small>
                {e$().time}
                <Show when={e$().where}>
                  {' · '}
                  {e$().where}
                </Show>
              </small>
            </button>
          )}
        </For>
      </div>
    </section>
  )
}
