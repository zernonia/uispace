// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DashboardTraffic } from '@registry/angular/dashboard-traffic'
import { deviceSeries, weekDays, trafficLists } from '../items'

@Component({
  selector: 'demo-dashboard-traffic',
  imports: [DashboardTraffic],
  template: `
    <us-dashboard-traffic [heading]="'Visitors'" [subtitle]="'last 7 days'" [series]="deviceSeries" [days]="weekDays" [lists]="trafficLists"></us-dashboard-traffic>
  `,
})
export class Example {
  protected readonly deviceSeries = deviceSeries
  protected readonly weekDays = weekDays
  protected readonly trafficLists = trafficLists
}
