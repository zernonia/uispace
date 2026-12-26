'use client'
// Generated from registry/habit-tracker/habit-tracker.spec.mjs: edit the spec, then run `pnpm generate`.
// Habits for the week: tick each day, see streaks, the week’s ring and a trend per habit.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function HabitTracker(props: HabitTrackerProps) {
  const [controller] = useState(() => createHabitTracker({ heading: props.heading, subheading: props.subheading, habits: props.habits, days: props.days }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onToggle: props.onToggle })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setHabits(props.habits), [controller, props.habits])
  useEffect(() => controller.setDays(props.days), [controller, props.days])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'habit-tracker', controller: controller, agent: {'actions':{'toggle':'Tick or untick a habit on a day: pass \'habitId:dayIndex\', like \'read:2\' (days count from 0).'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="habit-tracker" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="habit-tracker-grid">
        <div data-slot="habit-tracker-ring">
          <ProgressRing value={state.percent} />
          <b aria-live="polite">{state.summary}</b>
        </div>
        <ul data-slot="habit-tracker-list">
          {state.habits.map((h) => (
            <li key={h.id}>
              <div data-slot="habit-tracker-name">
                <span aria-hidden="true">{h.icon}</span>
                <b>{h.label}</b>
                <small>{h.streak}</small>
              </div>
              <div data-slot="habit-tracker-days" role="group" aria-label={h.label}>
                {h.cells.map((c) => (
                  <button key={c.id} type="button" role="checkbox" aria-checked={c.on ? 'true' : 'false'} aria-label={c.label} onClick={() => controller.toggle(c.id)}>{c.d}</button>
                ))}
              </div>
              <Sparkline data={h.history} label={h.label} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
