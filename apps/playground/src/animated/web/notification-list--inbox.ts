// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNotificationList, type NotificationListElement } from '@registry/web/notification-list'
import { log } from '../../components/web/log'
import { notices } from '../items'

export function mount(root: HTMLElement) {
  defineNotificationList()

  const el = document.createElement('us-notification-list') as NotificationListElement
  const apply = () => {
    el.items = notices.slice(0, 2)
    el.heading = 'Inbox'
  }
  apply()

  el.addEventListener('open', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.id}`)
  })
  el.addEventListener('dismiss', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Dismissed ${e.id}`)
  })
  root.append(el)
}
