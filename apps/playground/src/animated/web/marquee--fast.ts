// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMarquee, type MarqueeElement } from '@registry/web/marquee'
import { frameworks } from '../items'

export function mount(root: HTMLElement) {
  defineMarquee()

  const el = document.createElement('us-marquee') as MarqueeElement
  const apply = () => {
    el.items = frameworks
    el.speed = 140
  }
  apply()


  root.append(el)
}
