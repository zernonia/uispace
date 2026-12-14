// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSettingsAppearance, type SettingsAppearanceElement } from '@registry/web/settings-appearance'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineSettingsAppearance()

  const el = document.createElement('us-settings-appearance') as SettingsAppearanceElement
  const apply = () => {
    el.heading = 'Appearance'
    el.subheading = 'Pick a mode and an accent; the preview follows.'
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.dark ? "Dark" : "Light"}, ${e.accent}`)
  })
  root.append(el)
}
