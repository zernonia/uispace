// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTestimonialsGrid, type TestimonialsGridElement } from '@registry/web/testimonials-grid'
import { reviews } from '../items'

export function mount(root: HTMLElement) {
  defineTestimonialsGrid()

  const el = document.createElement('us-testimonials-grid') as TestimonialsGridElement
  const apply = () => {
    el.title = 'What people say'
    el.subtitle = 'Reviews from teams using uispace in production.'
    el.items = reviews
  }
  apply()


  root.append(el)
}
