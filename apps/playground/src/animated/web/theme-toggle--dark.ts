// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineThemeToggle, type ThemeToggleElement } from '@registry/web/theme-toggle'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineThemeToggle()

  const el = document.createElement('uv-theme-toggle') as ThemeToggleElement
  const apply = () => {
    el.dark = true
  }
  apply()
  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.dark ? 'Dark' : 'Light'} theme`)
  })
  root.append(el)
}
