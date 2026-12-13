// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DashboardRevenue } from '@registry/angular/dashboard-revenue'
import { useLog } from '../../components/angular/log'
import { revenueStreams, revenueRanges } from '../items'

@Component({
  selector: 'demo-dashboard-revenue',
  imports: [DashboardRevenue],
  template: `
    <us-dashboard-revenue [heading]="'Revenue'" [series]="revenueStreams" [ranges]="revenueRanges" (rangeChange)="onRangeChange($event)"></us-dashboard-revenue>
  `,
})
export class Example {
  protected readonly revenueStreams = revenueStreams
  protected readonly revenueRanges = revenueRanges
  protected readonly log = useLog()
  protected onRangeChange(e: any) {
    this.log(`Showing ${e.id}`)
  }
}
