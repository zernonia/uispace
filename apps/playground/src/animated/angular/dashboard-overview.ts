// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DashboardOverview } from '@registry/angular/dashboard-overview'
import { useLog } from '../../components/angular/log'
import { overviewRanges } from '../items'

@Component({
  selector: 'demo-dashboard-overview',
  imports: [DashboardOverview],
  template: `
    <uv-dashboard-overview [heading]="'Your numbers at a glance'" [subheading]="'Switch the range: every card and chart follows.'" [ranges]="overviewRanges" (rangeChange)="onRangeChange($event)"></uv-dashboard-overview>
  `,
})
export class Example {
  protected readonly overviewRanges = overviewRanges
  protected readonly log = useLog()
  protected onRangeChange(e: any) {
    this.log(`Range: ${e.range}`)
  }
}
