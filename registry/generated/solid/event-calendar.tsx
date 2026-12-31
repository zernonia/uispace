// Generated from registry/event-calendar/event-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A month, a week or a day of events. Drag one to move it, pull its edge to stretch it, draw on the empty hours to add one, or do it all from the keyboard.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createEventCalendar, type CalendarItem, type CalendarView, type CalendarChange } from '@uispace/core/event-calendar'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/solid/segmented-control'

export interface EventCalendarProps {
  items: CalendarItem[]
  period?: CalendarView
  date?: string
  now?: string
  from?: number
  to?: number
  step?: number
  weekStart?: number
  onItemsChange?: (event: { items: CalendarItem[]; item: CalendarItem; change: CalendarChange }) => void
  onPick?: (event: { item: CalendarItem }) => void
  onPeriodChange?: (event: { period: CalendarView; date: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function EventCalendar(props: EventCalendarProps) {
  const controller = createEventCalendar({
    items: props.items,
    period: props.period,
    date: props.date,
    now: props.now,
    from: props.from,
    to: props.to,
    step: props.step,
    weekStart: props.weekStart,
    onItemsChange: (event) => props.onItemsChange?.(event),
    onPick: (event) => props.onPick?.(event),
    onPeriodChange: (event) => props.onPeriodChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.period, (value) => controller.setPeriod(value))
  createEffect(() => props.date, (value) => controller.setDate(value))
  createEffect(() => props.now, (value) => controller.setNow(value))
  createEffect(() => props.from, (value) => controller.setFrom(value))
  createEffect(() => props.to, (value) => controller.setTo(value))
  createEffect(() => props.step, (value) => controller.setStep(value))
  createEffect(() => props.weekStart, (value) => controller.setWeekStart(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'event-calendar', controller: controller, agent: {'actions':{'show':'Change the view: pass \'day\', \'week\' or \'month\'.','go':'Forward or back by what is shown: pass 1 or -1; 0 goes to today.','openDay':'Open one day: pass its date, \'YYYY-MM-DD\'.','pick':'Pick an event: pass its id.','add':'Add an event: pass a title, a start and an end (\'YYYY-MM-DDTHH:MM\').','moveTo':'Move an event: pass its id and the new start. It keeps its length.','rename':'Rename an event: pass its id and the title.','remove':'Remove an event: pass its id.'},'confirm':{'remove':'Remove this event from the calendar?'},'live':['line']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="event-calendar" data-us="" ref={root} data-view={state().view} data-dragging={state().dragging ? '' : undefined} aria-label={state().title} class={props.class} style={{ '--cols': state().cols, '--weeks': state().weeks, '--span': state().span }}>
      <header data-slot="event-calendar-bar">
        <h3 data-slot="event-calendar-title" aria-live="polite">{state().title}</h3>
        <div data-slot="event-calendar-nav">
          <button type="button" data-slot="event-calendar-step" aria-label={'Previous ' + state().unit} onClick={() => controller.go(-1)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5"></path></svg>
          </button>
          <button type="button" data-slot="event-calendar-today" onClick={() => controller.go(0)}>Today</button>
          <button type="button" data-slot="event-calendar-step" aria-label={'Next ' + state().unit} onClick={() => controller.go(1)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5"></path></svg>
          </button>
        </div>
        <SegmentedControl data-part="event-calendar-views" aria-label="View" value={state().view} onValueChange={($value: any) => controller.show($value)}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          <For each={state().views} keyed={(v: any) => v.id}>
            {(v$: () => any) => (
              <SegmentedControlItem value={v$().id}>{v$().label}</SegmentedControlItem>
            )}
          </For>
        </SegmentedControl>
      </header>
      <div data-slot="event-calendar-heads">
        <For each={state().heads} keyed={(h: any) => h.id}>
          {(h$: () => any) => (
            <div data-slot="event-calendar-head" data-today={h$().today ? '' : undefined}>
              <span>{h$().name}</span>
              <Show when={h$().num}>
                <button type="button" data-slot="event-calendar-num" aria-label={'Open ' + h$().aria} onClick={() => controller.openDay(h$().id)}>{h$().num}</button>
              </Show>
            </div>
          )}
        </For>
      </div>
      <Show when={state().strip}>
        <div data-slot="event-calendar-strip" style={{ '--rows': state().stripRows }}>
          <span data-slot="event-calendar-strip-label">All day</span>
          <div data-slot="event-calendar-strip-lane">
            <For each={state().strips} keyed={(s: any) => s.key}>
              {(s$: () => any) => (
                <button type="button" data-slot="event-calendar-whole" aria-label={s$().aria} data-picked={s$().picked ? '' : undefined} onClick={() => controller.pick(s$().id)} style={{ '--c': s$().color, '--x': s$().x, '--w': s$().w, '--row': s$().row }}>{s$().title}</button>
              )}
            </For>
          </div>
        </div>
      </Show>
      <div data-slot="event-calendar-body">
        <Show when={state().timed}>
          <div data-slot="event-calendar-hours" aria-hidden="true">
            <For each={state().hours} keyed={(t: any) => t.id}>
              {(t$: () => any) => (
                <span>{t$().label}</span>
              )}
            </For>
          </div>
        </Show>
        <div data-slot="event-calendar-sheet">
          <div data-slot="event-calendar-cells">
            <For each={state().cells} keyed={(d: any) => d.id}>
              {(d$: () => any) => (
                <div data-slot="event-calendar-cell" data-today={d$().today ? '' : undefined} data-off={d$().off ? '' : undefined} data-rest={d$().rest ? '' : undefined}>
                  <Show when={d$().num}>
                    <button type="button" data-slot="event-calendar-num" aria-label={'Open ' + d$().aria} onClick={() => controller.openDay(d$().id)}>{d$().num}</button>
                  </Show>
                </div>
              )}
            </For>
          </div>
          <Show when={state().line}>
            <div data-slot="event-calendar-now" aria-hidden="true" style={{ '--x': state().line?.x, '--y': state().line?.y, '--w': state().line?.w }}><span>{state().line?.label}</span></div>
          </Show>
          <For each={state().boxes} keyed={(e: any) => e.key}>
            {(e$: () => any) => (
              <div data-slot="event-calendar-event" data-id={e$().id} data-whole={e$().whole ? '' : undefined} data-small={e$().small ? '' : undefined} data-first={e$().first ? '' : undefined} data-last={e$().last ? '' : undefined} data-picked={e$().picked ? '' : undefined} data-dragging={e$().dragging ? '' : undefined} data-fixed={e$().fixed ? '' : undefined} style={{ '--c': e$().color, '--x': e$().x, '--y': e$().y, '--w': e$().w, '--h': e$().h, '--z': e$().z }}>
                <button type="button" data-slot="event-calendar-press" aria-label={e$().aria} aria-pressed={e$().picked ? 'true' : 'false'}>
                  <b>{e$().title}</b>
                  <Show when={e$().time}>
                    <small>{e$().time}</small>
                  </Show>
                  <Show when={e$().place}>
                    <small>{e$().place}</small>
                  </Show>
                </button>
                <Show when={e$().naming}>
                  <input data-slot="event-calendar-name" type="text" placeholder="New event" aria-label="Event title" autocomplete="off" />
                </Show>
                <Show when={state().timed && !e$().fixed}>
                  <span data-slot="event-calendar-edge" data-edge="start" aria-hidden="true"></span>
                </Show>
                <Show when={state().timed && !e$().fixed}>
                  <span data-slot="event-calendar-edge" data-edge="end" aria-hidden="true"></span>
                </Show>
              </div>
            )}
          </For>
          <For each={state().more} keyed={(m: any) => m.id}>
            {(m$: () => any) => (
              <button type="button" data-slot="event-calendar-more" aria-label={m$().aria} onClick={() => controller.openDay(m$().day)} style={{ '--x': m$().x, '--y': m$().y }}>{m$().label}</button>
            )}
          </For>
        </div>
      </div>
      <p data-slot="sr-only" aria-live="polite">{state().said}</p>
    </section>
  )
}
