// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLogosMarquee, type LogosMarqueeElement } from '@registry/web/logos-marquee'
import { logoNames } from '../items'

export function mount(root: HTMLElement) {
  defineLogosMarquee()

  const el = document.createElement('us-logos-marquee') as LogosMarqueeElement
  const apply = () => {
    el.heading = 'Trusted by teams shipping every day'
    el.logos = logoNames
  }
  apply()


  root.append(el)
}
