// Generated from registry/hero-calendar/hero-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a week that defends itself: send it a meeting, or drag one onto a focus block, and the meeting springs to the nearest free time. One email field sits beside the promise.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroCalendar, type CalendarEvent, type CalendarInvite } from '@uispace/core/blocks/hero-calendar'

export interface HeroCalendarProps {
  heading: string
  subheading?: string
  placeholder?: string
  button?: string
  note?: string
  done?: string
  days: string[]
  from?: number
  to?: number
  events: CalendarEvent[]
  invites?: CalendarInvite[]
  invite?: string
  hint?: string
  moved?: string
  onSubscribe?: (event: { email: string }) => void
  onMove?: (event: { id: string; day: number; start: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroCalendar(props: HeroCalendarProps) {
  const controller = createHeroCalendar({
    heading: props.heading,
    subheading: props.subheading,
    placeholder: props.placeholder,
    button: props.button,
    note: props.note,
    done: props.done,
    days: props.days,
    from: props.from,
    to: props.to,
    events: props.events,
    invites: props.invites,
    invite: props.invite,
    hint: props.hint,
    moved: props.moved,
    onSubscribe: (event) => props.onSubscribe?.(event),
    onMove: (event) => props.onMove?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  createEffect(() => props.button, (value) => controller.setButton(value))
  createEffect(() => props.note, (value) => controller.setNote(value))
  createEffect(() => props.done, (value) => controller.setDone(value))
  createEffect(() => props.days, (value) => controller.setDays(value))
  createEffect(() => props.from, (value) => controller.setFrom(value))
  createEffect(() => props.to, (value) => controller.setTo(value))
  createEffect(() => props.events, (value) => controller.setEvents(value))
  createEffect(() => props.invites, (value) => controller.setInvites(value))
  createEffect(() => props.invite, (value) => controller.setInvite(value))
  createEffect(() => props.hint, (value) => controller.setHint(value))
  createEffect(() => props.moved, (value) => controller.setMoved(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-calendar', controller: controller, agent: {'actions':{'receive':'Send the calendar a meeting and watch where it puts it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-calendar" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="hero-calendar-copy">
        <h1>{state().heading}</h1>
        <div data-slot="hero-calendar-side">
          <Show when={state().subheading}>
            <p>{state().subheading}</p>
          </Show>
          <Show when={!state().joined} fallback={<p data-slot="hero-calendar-done" role="status">{state().thanks}</p>}>
            <form data-slot="hero-calendar-form" novalidate="">
              <input data-slot="hero-calendar-input" type="email" name="email" autocomplete="email" aria-label="Email address" placeholder={state().placeholder} aria-invalid={state().error ? 'true' : undefined} />
              <button type="submit" data-slot="button" data-variant="solid" data-size="lg">{state().button}</button>
            </form>
          </Show>
          <p data-slot="hero-calendar-note" aria-live="polite" data-error={state().error ? '' : undefined}>{state().error || state().note}</p>
        </div>
      </div>
      <div data-slot="hero-calendar-week">
        <div data-slot="hero-calendar-bar">
          <p role="status">{state().news || state().hint}</p>
          <Show when={state().invite}>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={state().busy} onClick={() => controller.receive()}>{state().invite}</button>
          </Show>
        </div>
        <div data-slot="hero-calendar-days" aria-hidden="true" style={{ '--cols': state().cols }}>
          <For each={state().days} keyed={(d: any) => d.id}>
            {(d$: () => any) => (
              <span>{d$().label}</span>
            )}
          </For>
        </div>
        <div data-slot="hero-calendar-body" style={{ '--cols': state().cols, '--rows': state().rows }}>
          <div data-slot="hero-calendar-hours" aria-hidden="true">
            <For each={state().hours} keyed={(h: any) => h.id}>
              {(h$: () => any) => (
                <span>{h$().label}</span>
              )}
            </For>
          </div>
          <ul data-slot="hero-calendar-list" aria-label="This week">
            <For each={state().events} keyed={(e: any) => e.id}>
              {(e$: () => any) => (
                <li data-slot="hero-calendar-event" data-id={e$().id} data-kind={e$().kind} data-guard={e$().guard ? '' : undefined} data-dragging={e$().dragging ? '' : undefined} data-guest={e$().guest ? '' : undefined} data-short={e$().short ? '' : undefined} style={{ '--d': e$().d, '--s': e$().s, '--l': e$().l }}>
                  <div>
                    <b>{e$().title}</b>
                    <small aria-hidden="true">{e$().when}</small>
                    <span data-slot="sr-only">{e$().spoken}</span>
                    <Show when={e$().who}>
                      <small data-slot="hero-calendar-who">{e$().who}</small>
                    </Show>
                  </div>
                </li>
              )}
            </For>
          </ul>
        </div>
      </div>
    </section>
  )
}
