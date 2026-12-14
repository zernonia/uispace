// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLaunchCountdown, type LaunchCountdownElement } from '@registry/web/launch-countdown'
import { log } from '../../components/web/log'
import { boardPeople } from '../items'

export function mount(root: HTMLElement) {
  defineLaunchCountdown()

  const el = document.createElement('us-launch-countdown') as LaunchCountdownElement
  const apply = () => {
    el.heading = 'uispace 1.0 lands soon'
    el.subheading = 'Be first to know.'
    el.days = 3
    el.people = boardPeople
    el.count = 1280
  }
  apply()

  el.addEventListener('join', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Joined: ${e.email}`)
  })
  root.append(el)
}
