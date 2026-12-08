/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { TestimonialsGrid } from '@registry/react/testimonials-grid'
import { reviews } from '../items'

export function Example() {
  return (
    <TestimonialsGrid title={'What people say'} subtitle={'Reviews from teams using uiverse in production.'} items={reviews} />
  )
}
