// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLogosCycle, type LogosCycleElement } from '@registry/web/logos-cycle'
import { logoNames } from '../items'

export function mount(root: HTMLElement) {
  defineLogosCycle()

  const el = document.createElement('us-logos-cycle') as LogosCycleElement
  const apply = () => {
    el.heading = 'Trusted by teams at'
    el.logos = logoNames
  }
  apply()


  root.append(el)
}
