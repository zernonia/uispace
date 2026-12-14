// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSettingsList, type SettingsListElement } from '@registry/web/settings-list'
import { log } from '../../components/web/log'
import { settings } from '../items'

export function mount(root: HTMLElement) {
  defineSettingsList()

  const el = document.createElement('us-settings-list') as SettingsListElement
  const apply = () => {
    el.groups = settings.slice(0, 1)
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.id} → ${e.value}`)
  })
  root.append(el)
}
