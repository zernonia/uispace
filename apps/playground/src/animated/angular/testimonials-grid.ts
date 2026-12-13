// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TestimonialsGrid } from '@registry/angular/testimonials-grid'
import { reviews } from '../items'

@Component({
  selector: 'demo-testimonials-grid',
  imports: [TestimonialsGrid],
  template: `
    <us-testimonials-grid [title]="'What people say'" [subtitle]="'Reviews from teams using uispace in production.'" [items]="reviews"></us-testimonials-grid>
  `,
})
export class Example {
  protected readonly reviews = reviews
}
