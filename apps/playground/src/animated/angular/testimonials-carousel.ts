// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TestimonialsCarousel } from '@registry/angular/testimonials-carousel'
import { testimonials } from '../items'

@Component({
  selector: 'demo-testimonials-carousel',
  imports: [TestimonialsCarousel],
  template: `
    <us-testimonials-carousel [heading]="'Loved by people who ship'" [items]="testimonials"></us-testimonials-carousel>
  `,
})
export class Example {
  protected readonly testimonials = testimonials
}
