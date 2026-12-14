// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTestimonialsCarousel, type TestimonialsCarouselElement } from '@registry/web/testimonials-carousel'
import { testimonials } from '../items'

export function mount(root: HTMLElement) {
  defineTestimonialsCarousel()

  const el = document.createElement('us-testimonials-carousel') as TestimonialsCarouselElement
  const apply = () => {
    el.heading = 'Loved by people who ship'
    el.items = testimonials
  }
  apply()


  root.append(el)
}
