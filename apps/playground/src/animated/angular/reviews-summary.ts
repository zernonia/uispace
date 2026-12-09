// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ReviewsSummary } from '@registry/angular/reviews-summary'
import { useLog } from '../../components/angular/log'
import { productReviews } from '../items'

@Component({
  selector: 'demo-reviews-summary',
  imports: [ReviewsSummary],
  template: `
    <uv-reviews-summary [reviews]="productReviews" (helpful)="onHelpful($event)"></uv-reviews-summary>
  `,
})
export class Example {
  protected readonly productReviews = productReviews
  protected readonly log = useLog()
  protected onHelpful(e: any) {
    this.log(`Helpful: ${e.id}`)
  }
}
