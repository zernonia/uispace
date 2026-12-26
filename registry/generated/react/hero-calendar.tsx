'use client'
// Generated from registry/hero-calendar/hero-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a week that defends itself: send it a meeting, or drag one onto a focus block, and the meeting springs to the nearest free time. One email field sits beside the promise.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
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
  className?: string
}

export function HeroCalendar(props: HeroCalendarProps) {
  const [controller] = useState(() => createHeroCalendar({ heading: props.heading, subheading: props.subheading, placeholder: props.placeholder, button: props.button, note: props.note, done: props.done, days: props.days, from: props.from, to: props.to, events: props.events, invites: props.invites, invite: props.invite, hint: props.hint, moved: props.moved }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSubscribe: props.onSubscribe, onMove: props.onMove })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => controller.setButton(props.button), [controller, props.button])
  useEffect(() => controller.setNote(props.note), [controller, props.note])
  useEffect(() => controller.setDone(props.done), [controller, props.done])
  useEffect(() => controller.setDays(props.days), [controller, props.days])
  useEffect(() => controller.setFrom(props.from), [controller, props.from])
  useEffect(() => controller.setTo(props.to), [controller, props.to])
  useEffect(() => controller.setEvents(props.events), [controller, props.events])
  useEffect(() => controller.setInvites(props.invites), [controller, props.invites])
  useEffect(() => controller.setInvite(props.invite), [controller, props.invite])
  useEffect(() => controller.setHint(props.hint), [controller, props.hint])
  useEffect(() => controller.setMoved(props.moved), [controller, props.moved])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-calendar', controller: controller, agent: {'actions':{'receive':'Send the calendar a meeting and watch where it puts it.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-calendar" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="hero-calendar-copy">
        <h1>{state.heading}</h1>
        <div data-slot="hero-calendar-side">
          {state.subheading ? (
            <p>{state.subheading}</p>
          ) : null}
          {!state.joined ? (
            <form data-slot="hero-calendar-form" noValidate>
              <input data-slot="hero-calendar-input" type="email" name="email" autoComplete="email" aria-label="Email address" placeholder={state.placeholder} aria-invalid={state.error ? 'true' : undefined} />
              <button type="submit" data-slot="button" data-variant="solid" data-size="lg">{state.button}</button>
            </form>
          ) : (
            <p data-slot="hero-calendar-done" role="status">{state.thanks}</p>
          )}
          <p data-slot="hero-calendar-note" aria-live="polite" data-error={state.error ? '' : undefined}>{state.error || state.note}</p>
        </div>
      </div>
      <div data-slot="hero-calendar-week">
        <div data-slot="hero-calendar-bar">
          <p role="status">{state.news || state.hint}</p>
          {state.invite ? (
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={state.busy} onClick={() => controller.receive()}>{state.invite}</button>
          ) : null}
        </div>
        <div data-slot="hero-calendar-days" aria-hidden="true" style={{ '--cols': state.cols } as CSSProperties}>
          {state.days.map((d) => (
            <span key={d.id}>{d.label}</span>
          ))}
        </div>
        <div data-slot="hero-calendar-body" style={{ '--cols': state.cols, '--rows': state.rows } as CSSProperties}>
          <div data-slot="hero-calendar-hours" aria-hidden="true">
            {state.hours.map((h) => (
              <span key={h.id}>{h.label}</span>
            ))}
          </div>
          <ul data-slot="hero-calendar-list" aria-label="This week">
            {state.events.map((e) => (
              <li key={e.id} data-slot="hero-calendar-event" data-id={e.id} data-kind={e.kind} data-guard={e.guard ? '' : undefined} data-dragging={e.dragging ? '' : undefined} data-guest={e.guest ? '' : undefined} data-short={e.short ? '' : undefined} style={{ '--d': e.d, '--s': e.s, '--l': e.l } as CSSProperties}>
                <div>
                  <b>{e.title}</b>
                  <small aria-hidden="true">{e.when}</small>
                  <span data-slot="sr-only">{e.spoken}</span>
                  {e.who ? (
                    <small data-slot="hero-calendar-who">{e.who}</small>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
