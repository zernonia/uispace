// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { AreaChart } from '@registry/angular/area-chart'
import { trafficSeries, trafficRows, shuffleRows } from '../items'

@Component({
  selector: 'demo-area-chart--linear',
  imports: [AreaChart],
  template: `
    <div data-slot="stack">
      <uv-area-chart [series]="trafficSeries" [data]="data()" [stacked]="true" [curve]="'linear'"></uv-area-chart>
      <div data-slot="controls"><button type="button" (click)="data.set(shuffleRows(data()))">New data</button></div>
    </div>
  `,
})
export class Example {
  protected readonly trafficSeries = trafficSeries
  protected readonly trafficRows = trafficRows
  protected readonly shuffleRows = shuffleRows
  protected readonly data = signal(trafficRows)
}
