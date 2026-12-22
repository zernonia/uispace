// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroTerminal, type HeroTerminalElement } from '@registry/web/hero-terminal'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineHeroTerminal()

  const el = document.createElement('us-hero-terminal') as HeroTerminalElement
  const apply = () => {
    el.badge = 'v1.0 is out'
    el.title = 'Motion-first components for every framework'
    el.subtitle = 'One install, six frameworks. Springs, gestures and physics that feel the same everywhere.'
    el.command = 'npx uispace add pricing-toggle'
    el.output = 'Ready. Import the component and press save.'
  }
  apply()

  el.addEventListener('copy', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Copied ${e.command}`)
  })
  el.addEventListener('start', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Get started')
  })
  root.append(el)
}
