// Generated from registry/calendar-planner/calendar-planner.spec.mjs: edit the spec, then run `pnpm generate`.
// A planner: a week calendar beside the day’s agenda; picking a day shows its events.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function CalendarPlanner(props: CalendarPlannerProps) {
  const controller = createCalendarPlanner({
    heading: props.heading,
    subheading: props.subheading,
    days: props.days,
    value: props.value,
    from: props.from,
    to: props.to,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.days, (value) => controller.setDays(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.from, (value) => controller.setFrom(value))
  createEffect(() => props.to, (value) => controller.setTo(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'calendar-planner', controller: controller, agent: {'actions':{'pick':'Show a day’s events: pass the date as YYYY-MM-DD.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="calendar-planner" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="calendar-planner-grid">
        <article data-slot="block-panel" data-panel="calendar">
          <header data-slot="block-panel-head"><h3>This week</h3></header>
          <MiniCalendar value={state().value} onValueChange={($event) => controller.pick($event.value)} />
          <ul data-slot="calendar-planner-busy">
            <For each={state().busy} keyed={(d: any) => d.id}>
              {(d$: () => any) => (
                <li>
                  <button type="button" aria-current={d$().on ? 'date' : undefined} onClick={() => controller.pick(d$().id)}>{d$().label}<b>{d$().count}</b></button>
                </li>
              )}
            </For>
          </ul>
        </article>
        <Agenda events={state().events} day={state().day} from={state().from} to={state().to} />
      </div>
    </section>
  )
}
