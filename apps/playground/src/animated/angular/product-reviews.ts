// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ProductReviews } from '@registry/angular/product-reviews'
import { useLog } from '../../components/angular/log'
import { reviewItems } from '../items'

@Component({
  selector: 'demo-product-reviews',
  imports: [ProductReviews],
  template: `
    <uv-product-reviews [heading]="'What people say'" [subheading]="'Tap a row of stars to read just those.'" [reviews]="reviewItems" (filter)="onFilter($event)"></uv-product-reviews>
  `,
})
export class Example {
  protected readonly reviewItems = reviewItems
  protected readonly log = useLog()
  protected onFilter(e: any) {
    this.log(e.stars ? `${e.stars} stars` : 'All reviews')
  }
}
