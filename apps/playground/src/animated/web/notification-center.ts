// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNotificationCenter, type NotificationCenterElement } from '@registry/web/notification-center'
import { log } from '../../components/web/log'
import { notices, settings } from '../items'

export function mount(root: HTMLElement) {
  defineNotificationCenter()

  const el = document.createElement('us-notification-center') as NotificationCenterElement
  const apply = () => {
    el.heading = 'Inbox'
    el.subheading = 'What happened while you were away.'
    el.items = notices
    el.groups = settings
  }
  apply()

  el.addEventListener('open', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.id}`)
  })
  root.append(el)
}
