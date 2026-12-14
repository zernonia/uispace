// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroSearch, type HeroSearchElement } from '@registry/web/hero-search'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineHeroSearch()

  const el = document.createElement('us-hero-search') as HeroSearchElement
  const apply = () => {
    el.heading = 'Find the component you’re picturing'
    el.subheading = 'Search 240 motion-first components, blocks and templates by what they do, not what they’re called.'
    el.examples = ['a card that flips on hover', 'pricing with a yearly toggle', 'a sheet you can fling away', 'confetti on success']
    el.popular = ['Pricing', 'Hero', 'Dashboard', 'Charts', 'Login']
  }
  apply()

  el.addEventListener('search', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Searched “${e.query}”`)
  })
  root.append(el)
}
