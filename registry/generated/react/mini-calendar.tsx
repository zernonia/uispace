'use client'
// Generated from registry/mini-calendar/mini-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A week strip: step a week at a time with the days sliding across, pick a day; today is marked.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createMiniCalendar } from '@uispace/core/mini-calendar'

export interface MiniCalendarProps {
  value?: string
  locale?: string
  onValueChange?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function MiniCalendar(props: MiniCalendarProps) {
  const [controller] = useState(() => createMiniCalendar({ value: props.value, locale: props.locale }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setLocale(props.locale), [controller, props.locale])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'mini-calendar', controller: controller, agent: {'actions':{'previous':'Go back a week.','next':'Go forward a week.','today':'Jump to today.','select':'Pick a day: pass the date as YYYY-MM-DD.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="mini-calendar" data-us="" ref={root} className={props.className}>
      <div data-slot="mini-calendar-head">
        <span data-slot="mini-calendar-month" aria-live="polite">{state.month}</span>
        <div data-slot="mini-calendar-nav">
          <button type="button" data-slot="mini-calendar-prev" aria-label="Previous week" onClick={() => controller.previous()}>‹</button>
          <button type="button" data-slot="mini-calendar-today" onClick={() => controller.today()}>Today</button>
          <button type="button" data-slot="mini-calendar-next" aria-label="Next week" onClick={() => controller.next()}>›</button>
        </div>
      </div>
      <div data-slot="mini-calendar-days">
        {state.days.map((day) => (
          <button key={day.iso} type="button" data-slot="mini-calendar-day" data-iso={day.iso} aria-pressed={day.selected ? 'true' : 'false'} data-today={day.today ? '' : undefined} onClick={() => controller.select(day.iso)}>
            <span data-slot="mini-calendar-weekday" aria-hidden="true">{day.weekday}</span>
            <span data-slot="mini-calendar-date" aria-hidden="true">{day.day}</span>
            <span data-slot="sr-only">{day.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
