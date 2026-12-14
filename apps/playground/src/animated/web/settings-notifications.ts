// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSettingsNotifications, type SettingsNotificationsElement } from '@registry/web/settings-notifications'
import { log } from '../../components/web/log'
import { notifyEvents, notifyValue } from '../items'

export function mount(root: HTMLElement) {
  defineSettingsNotifications()

  const el = document.createElement('us-settings-notifications') as SettingsNotificationsElement
  const apply = () => {
    el.events = notifyEvents
    el.value = notifyValue
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${Object.values(e.value).flat().length} on${e.paused ? ", paused" : ""}`)
  })
  root.append(el)
}
