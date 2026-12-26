// Generated from registry/habit-tracker/habit-tracker.spec.mjs: edit the spec, then run `pnpm generate`.
// Habits for the week: tick each day, see streaks, the week’s ring and a trend per habit.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHabitTracker, type Habit } from '@uispace/core/blocks/habit-tracker'
import { ProgressRing } from './progress-ring'
import { Sparkline } from './sparkline'

export interface HabitTrackerProps {
  heading?: string
  subheading?: string
  habits: Habit[]
  days?: string[]
  onToggle?: (event: { id: string; day: number; done: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HabitTracker(props: HabitTrackerProps) {
  const controller = createHabitTracker({
    heading: props.heading,
    subheading: props.subheading,
    habits: props.habits,
    days: props.days,
    onToggle: (event) => props.onToggle?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.habits, (value) => controller.setHabits(value))
  createEffect(() => props.days, (value) => controller.setDays(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'habit-tracker', controller: controller, agent: {'actions':{'toggle':'Tick or untick a habit on a day: pass \'habitId:dayIndex\', like \'read:2\' (days count from 0).'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="habit-tracker" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="habit-tracker-grid">
        <div data-slot="habit-tracker-ring">
          <ProgressRing value={state().percent} />
          <b aria-live="polite">{state().summary}</b>
        </div>
        <ul data-slot="habit-tracker-list">
          <For each={state().habits} keyed={(h: any) => h.id}>
            {(h$: () => any) => (
              <li>
                <div data-slot="habit-tracker-name">
                  <span aria-hidden="true">{h$().icon}</span>
                  <b>{h$().label}</b>
                  <small>{h$().streak}</small>
                </div>
                <div data-slot="habit-tracker-days" role="group" aria-label={h$().label}>
                  <For each={h$().cells} keyed={(c: any) => c.id}>
                    {(c$: () => any) => (
                      <button type="button" role="checkbox" aria-checked={c$().on ? 'true' : 'false'} aria-label={c$().label} onClick={() => controller.toggle(c$().id)}>{c$().d}</button>
                    )}
                  </For>
                </div>
                <Sparkline data={h$().history} label={h$().label} />
              </li>
            )}
          </For>
        </ul>
      </div>
    </section>
  )
}
