// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RatingSummary } from '@registry/angular/rating-summary'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-rating-summary--mixed',
  imports: [RatingSummary],
  template: `
    <uv-rating-summary [counts]="[120, 140, 90, 60, 80]" (filter)="onFilter($event)"></uv-rating-summary>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onFilter(e: any) {
    this.log(e.stars ? `Showing ${e.stars}-star reviews` : 'Showing every review')
  }
}
