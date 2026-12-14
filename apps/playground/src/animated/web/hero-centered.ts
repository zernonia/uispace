// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroCentered, type HeroCenteredElement } from '@registry/web/hero-centered'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineHeroCentered()

  const el = document.createElement('us-hero-centered') as HeroCenteredElement
  const apply = () => {
    el.badge = 'Page templates are here'
    el.title = 'Motion that feels native, in every framework'
    el.subtitle = 'One behaviour core and generated adapters for React, Vue, Svelte, Solid, Angular and Web Components.'
    el.primary = 'Browse components'
    el.secondary = 'Read the docs'
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Clicked ${e.action}`)
  })
  root.append(el)
}
