// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SalesLeaderboard } from '@registry/angular/sales-leaderboard'
import { useLog } from '../../components/angular/log'
import { salesReps, salesPeriods } from '../items'

@Component({
  selector: 'demo-sales-leaderboard',
  imports: [SalesLeaderboard],
  template: `
    <uv-sales-leaderboard [heading]="'Leaderboard'" [subheading]="'Who closed the most.'" [reps]="salesReps" [periods]="salesPeriods" (periodChange)="onPeriodChange($event)"></uv-sales-leaderboard>
  `,
})
export class Example {
  protected readonly salesReps = salesReps
  protected readonly salesPeriods = salesPeriods
  protected readonly log = useLog()
  protected onPeriodChange(e: any) {
    this.log(`Period ${e.id}`)
  }
}
