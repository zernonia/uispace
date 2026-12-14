// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMarquee, type MarqueeElement } from '@registry/web/marquee'
import { frameworks, tagsList } from '../items'

export function mount(root: HTMLElement) {
  defineMarquee()

  const el = document.createElement('us-marquee') as MarqueeElement
  const apply = () => {
    el.items = tagsList
  }
  apply()


  root.append(el)
}
