// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFocusSession, type FocusSessionElement } from '@registry/web/focus-session'
import { log } from '../../components/web/log'
import { todos } from '../items'

export function mount(root: HTMLElement) {
  defineFocusSession()

  const el = document.createElement('us-focus-session') as FocusSessionElement
  const apply = () => {
    el.heading = 'Deep work'
    el.subheading = 'One timer, one list.'
    el.tasks = todos
    el.minutes = 25
  }
  apply()

  el.addEventListener('session', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.sessions} sessions`)
  })
  root.append(el)
}
