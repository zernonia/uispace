// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { AreaChart } from '@registry/angular/area-chart'
import { trafficSeries, trafficRows, shuffleRows, money } from '../items'

@Component({
  selector: 'demo-area-chart--money',
  imports: [AreaChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Visitors by channel</small><b>184,920</b></span><em class="scene-delta">↑ 12.4%</em><span class="scene-range">Jan – Sep</span></div>
      <div data-slot="stack">
        <uv-area-chart [series]="trafficSeries" [data]="data()" [stacked]="true" [format]="money"></uv-area-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleRows(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly trafficSeries = trafficSeries
  protected readonly trafficRows = trafficRows
  protected readonly shuffleRows = shuffleRows
  protected readonly money = money
  protected readonly data = signal(trafficRows)
}
