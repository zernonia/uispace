// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RatingSummary } from '@registry/angular/rating-summary'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-rating-summary--new',
  imports: [RatingSummary],
  template: `
    <uv-rating-summary [counts]="[3, 1, 0, 0, 1]" [label]="'5 reviews'" (filter)="onFilter($event)"></uv-rating-summary>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onFilter(e: any) {
    this.log(e.stars ? `Showing ${e.stars}-star reviews` : 'Showing every review')
  }
}
