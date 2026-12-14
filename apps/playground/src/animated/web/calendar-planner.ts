// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCalendarPlanner, type CalendarPlannerElement } from '@registry/web/calendar-planner'
import { log } from '../../components/web/log'
import { plannerDays } from '../items'

export function mount(root: HTMLElement) {
  defineCalendarPlanner()

  const el = document.createElement('us-calendar-planner') as CalendarPlannerElement
  const apply = () => {
    el.heading = 'Your week'
    el.subheading = 'Pick a day to see what is on.'
    el.days = plannerDays
    el.value = '2026-12-15'
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Day: ${e.date}`)
  })
  root.append(el)
}
