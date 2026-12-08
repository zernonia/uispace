// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TestimonialsMarquee } from '@registry/angular/testimonials-marquee'
import { testimonials } from '../items'

@Component({
  selector: 'demo-testimonials-marquee',
  imports: [TestimonialsMarquee],
  template: `
    <uv-testimonials-marquee [title]="'Loved by people who ship'" [items]="testimonials"></uv-testimonials-marquee>
  `,
})
export class Example {
  protected readonly testimonials = testimonials
}
