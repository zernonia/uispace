// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroSplit, type HeroSplitElement } from '@registry/web/hero-split'
import { log } from '../../components/web/log'
import { heroPoints } from '../items'

export function mount(root: HTMLElement) {
  defineHeroSplit()

  const el = document.createElement('us-hero-split') as HeroSplitElement
  const apply = () => {
    el.title = 'Ship the interface your product deserves'
    el.subtitle = 'Copy a block, keep the motion. Every piece works in six frameworks.'
    el.points = heroPoints
    el.cta = 'Start building'
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Started')
  })
  root.append(el)
}
