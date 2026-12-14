// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroTypewriter, type HeroTypewriterElement } from '@registry/web/hero-typewriter'
import { log } from '../../components/web/log'
import { heroWords, logoNames } from '../items'

export function mount(root: HTMLElement) {
  defineHeroTypewriter()

  const el = document.createElement('us-hero-typewriter') as HeroTypewriterElement
  const apply = () => {
    el.subheading = 'Motion-first components for React, Vue, Svelte, Solid, Angular and the web.'
    el.lead = 'Interfaces that'
    el.words = heroWords
    el.logos = logoNames
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Pressed ${e.action}`)
  })
  root.append(el)
}
