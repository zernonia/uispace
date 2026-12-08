// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TestimonialsGrid } from '@registry/angular/testimonials-grid'
import { reviews } from '../items'

@Component({
  selector: 'demo-testimonials-grid',
  imports: [TestimonialsGrid],
  template: `
    <uv-testimonials-grid [title]="'What people say'" [subtitle]="'Reviews from teams using uiverse in production.'" [items]="reviews"></uv-testimonials-grid>
  `,
})
export class Example {
  protected readonly reviews = reviews
}
