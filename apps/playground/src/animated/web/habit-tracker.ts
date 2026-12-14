// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHabitTracker, type HabitTrackerElement } from '@registry/web/habit-tracker'
import { log } from '../../components/web/log'
import { habits } from '../items'

export function mount(root: HTMLElement) {
  defineHabitTracker()

  const el = document.createElement('us-habit-tracker') as HabitTrackerElement
  const apply = () => {
    el.heading = 'This week'
    el.subheading = 'Small things, every day.'
    el.habits = habits
  }
  apply()

  el.addEventListener('toggle', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.id} day ${e.day}: ${e.done}`)
  })
  root.append(el)
}
