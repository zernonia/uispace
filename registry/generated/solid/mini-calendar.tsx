// Generated from registry/mini-calendar/mini-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A week strip: step a week at a time with the days sliding across, pick a day; today is marked.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createMiniCalendar } from '@uispace/core/mini-calendar'

export interface MiniCalendarProps {
  value?: string
  locale?: string
  onValueChange?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function MiniCalendar(props: MiniCalendarProps) {
  const controller = createMiniCalendar({
    value: props.value,
    locale: props.locale,
    onValueChange: (event) => props.onValueChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.locale, (value) => controller.setLocale(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'mini-calendar', controller: controller, agent: {'actions':{'previous':'Go back a week.','next':'Go forward a week.','today':'Jump to today.','select':'Pick a day: pass the date as YYYY-MM-DD.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="mini-calendar" data-us="" ref={root} class={props.class}>
      <div data-slot="mini-calendar-head">
        <span data-slot="mini-calendar-month" aria-live="polite">{state().month}</span>
        <div data-slot="mini-calendar-nav">
          <button type="button" data-slot="mini-calendar-prev" aria-label="Previous week" onClick={() => controller.previous()}>‹</button>
          <button type="button" data-slot="mini-calendar-today" onClick={() => controller.today()}>Today</button>
          <button type="button" data-slot="mini-calendar-next" aria-label="Next week" onClick={() => controller.next()}>›</button>
        </div>
      </div>
      <div data-slot="mini-calendar-days">
        <For each={state().days} keyed={(day: any) => day.iso}>
          {(day$: () => any) => (
            <button type="button" data-slot="mini-calendar-day" data-iso={day$().iso} aria-pressed={day$().selected ? 'true' : 'false'} data-today={day$().today ? '' : undefined} onClick={() => controller.select(day$().iso)}>
              <span data-slot="mini-calendar-weekday" aria-hidden="true">{day$().weekday}</span>
              <span data-slot="mini-calendar-date" aria-hidden="true">{day$().day}</span>
              <span data-slot="sr-only">{day$().label}</span>
            </button>
          )}
        </For>
      </div>
    </div>
  )
}
