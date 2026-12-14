// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSettingsProfile, type SettingsProfileElement } from '@registry/web/settings-profile'
import { log } from '../../components/web/log'
import { profile } from '../items'

export function mount(root: HTMLElement) {
  defineSettingsProfile()

  const el = document.createElement('us-settings-profile') as SettingsProfileElement
  const apply = () => {
    el.profile = profile
  }
  apply()

  el.addEventListener('save', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Saved ${e.name}`)
  })
  root.append(el)
}
