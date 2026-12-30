// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSettingsDeveloper, type SettingsDeveloperElement } from '@registry/web/settings-developer'
import { log } from '../../components/web/log'
import { usage, keyFromServer } from '../items'

export function mount(root: HTMLElement) {
  defineSettingsDeveloper()
  let key = 'uv_live_8f2c1a9e4b7d3f60'
  const el = document.createElement('us-settings-developer') as SettingsDeveloperElement
  const apply = () => {
    el.heading = 'Developers'
    el.subheading = 'Keys, limits and a request to start from.'
    el.apiKey = key
    el.usage = usage
  }
  apply()

  el.addEventListener('rotate', (event) => {
    const e = (event as CustomEvent).detail
    key = keyFromServer(e.previous)
    apply()
    log(root, 'Rotated the key')
  })
  root.append(el)
}
