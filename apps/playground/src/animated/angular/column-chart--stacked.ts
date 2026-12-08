// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ColumnChart } from '@registry/angular/column-chart'
import { revenueSeries, revenueRows, shuffleRows } from '../items'

@Component({
  selector: 'demo-column-chart--stacked',
  imports: [ColumnChart],
  template: `
    <div data-slot="stack">
      <uv-column-chart [series]="revenueSeries" [data]="data()" [stacked]="stacked()"></uv-column-chart>
      <div data-slot="controls"><button type="button" (click)="data.set(shuffleRows(data()))">New data</button><button type="button" (click)="stacked.set(!stacked())">Stack or group</button></div>
    </div>
  `,
})
export class Example {
  protected readonly revenueSeries = revenueSeries
  protected readonly revenueRows = revenueRows
  protected readonly shuffleRows = shuffleRows
  protected readonly data = signal(revenueRows)
  protected readonly stacked = signal(true)
}
