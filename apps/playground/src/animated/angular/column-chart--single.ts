// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ColumnChart } from '@registry/angular/column-chart'
import { revenueSeries, revenueRows, shuffleRows } from '../items'

@Component({
  selector: 'demo-column-chart--single',
  imports: [ColumnChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Revenue by stream</small><b>$412,600</b></span><em class="scene-delta">↑ 8.1%</em><span class="scene-range">By quarter</span></div>
      <div data-slot="stack">
        <us-column-chart [series]="revenueSeries.slice(0, 1)" [data]="data()" [stacked]="stacked()"></us-column-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleRows(data()))">New data</button><button type="button" (click)="stacked.set(!stacked())">Stack or group</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly revenueSeries = revenueSeries
  protected readonly revenueRows = revenueRows
  protected readonly shuffleRows = shuffleRows
  protected readonly data = signal(revenueRows)
  protected readonly stacked = signal(false)
}
