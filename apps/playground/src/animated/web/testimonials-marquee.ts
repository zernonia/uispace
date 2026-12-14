// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTestimonialsMarquee, type TestimonialsMarqueeElement } from '@registry/web/testimonials-marquee'
import { testimonials } from '../items'

export function mount(root: HTMLElement) {
  defineTestimonialsMarquee()

  const el = document.createElement('us-testimonials-marquee') as TestimonialsMarqueeElement
  const apply = () => {
    el.title = 'Loved by people who ship'
    el.items = testimonials
  }
  apply()


  root.append(el)
}
