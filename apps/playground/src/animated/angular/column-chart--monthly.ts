// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ColumnChart } from '@registry/angular/column-chart'
import { revenueSeries, revenueRows, shuffleRows, trafficSeries, trafficRows } from '../items'

@Component({
  selector: 'demo-column-chart--monthly',
  imports: [ColumnChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Visitors by channel</small><b>184,920</b></span><span class="scene-range">Jan – Dec</span></div>
      <div data-slot="stack">
        <us-column-chart [series]="trafficSeries" [data]="data()" [stacked]="stacked()"></us-column-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleRows(data()))">New data</button><button type="button" (click)="stacked.set(!stacked())">Stack or group</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly revenueSeries = revenueSeries
  protected readonly revenueRows = revenueRows
  protected readonly shuffleRows = shuffleRows
  protected readonly trafficSeries = trafficSeries
  protected readonly trafficRows = trafficRows
  protected readonly data = signal(trafficRows)
  protected readonly stacked = signal(false)
}
