// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSettingsSecurity, type SettingsSecurityElement } from '@registry/web/settings-security'
import { log } from '../../components/web/log'
import { securityGroups } from '../items'

export function mount(root: HTMLElement) {
  defineSettingsSecurity()

  const el = document.createElement('us-settings-security') as SettingsSecurityElement
  const apply = () => {
    el.heading = 'Security'
    el.subheading = 'Keep the account yours.'
    el.groups = securityGroups
  }
  apply()

  el.addEventListener('save', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Saved (score ${e.score})`)
  })
  root.append(el)
}
