// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineActivityRings, type ActivityRingsElement } from '@registry/web/activity-rings'
import { log } from '../../components/web/log'
import { ringDays } from '../items'

export function mount(root: HTMLElement) {
  defineActivityRings()

  const el = document.createElement('us-activity-rings') as ActivityRingsElement
  const apply = () => {
    el.heading = 'Close your rings'
    el.subheading = 'Move, exercise, stand.'
    el.days = ringDays
  }
  apply()

  el.addEventListener('daychange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Day ${e.id}`)
  })
  root.append(el)
}
