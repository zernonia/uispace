// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroApp, type HeroAppElement } from '@registry/web/hero-app'
import { log } from '../../components/web/log'
import { phoneScreens } from '../items'

export function mount(root: HTMLElement) {
  defineHeroApp()

  const el = document.createElement('us-hero-app') as HeroAppElement
  const apply = () => {
    el.heading = 'Your money, finally in one place'
    el.subheading = 'Every account, card and goal on one screen, with a nudge before a bill lands. Free for your first year.'
    el.screens = phoneScreens
    el.rating = '4.9 from 12,000 ratings'
  }
  apply()

  el.addEventListener('store', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened the ${e.store} store`)
  })
  root.append(el)
}
