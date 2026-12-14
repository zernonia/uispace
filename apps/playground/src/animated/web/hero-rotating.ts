// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroRotating, type HeroRotatingElement } from '@registry/web/hero-rotating'
import { log } from '../../components/web/log'
import { heroWords } from '../items'

export function mount(root: HTMLElement) {
  defineHeroRotating()

  const el = document.createElement('us-hero-rotating') as HeroRotatingElement
  const apply = () => {
    el.title = 'Build interfaces that'
    el.words = heroWords
    el.subtitle = 'Components with real springs and gestures, for React, Vue, Svelte, Solid, Angular and the web.'
    el.secondary = 'Read the docs'
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Clicked ${e.action}`)
  })
  root.append(el)
}
