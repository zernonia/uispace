// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSettingsDeveloper, type SettingsDeveloperElement } from '@registry/web/settings-developer'
import { log } from '../../components/web/log'
import { usage } from '../items'

export function mount(root: HTMLElement) {
  defineSettingsDeveloper()

  const el = document.createElement('us-settings-developer') as SettingsDeveloperElement
  const apply = () => {
    el.heading = 'Developers'
    el.subheading = 'Keys, limits and a request to start from.'
    el.apiKey = 'uv_live_8f2c1a9e4b7d3f60'
    el.usage = usage
  }
  apply()

  el.addEventListener('rotate', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Rotated the key')
  })
  root.append(el)
}
