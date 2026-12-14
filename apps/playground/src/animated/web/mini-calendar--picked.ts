// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMiniCalendar, type MiniCalendarElement } from '@registry/web/mini-calendar'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineMiniCalendar()

  const el = document.createElement('us-mini-calendar') as MiniCalendarElement
  const apply = () => {
    el.value = '2026-12-24'
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Picked ${e.value}`)
  })
  root.append(el)
}
