// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ComposedChart } from '@registry/angular/composed-chart'
import { composedSeries, composedRows, shuffleRows, usdWhole, trendSeries, trendRows } from '../items'

@Component({
  selector: 'demo-composed-chart--trend',
  imports: [ComposedChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Sign-ups against target</small><b>2,846</b></span><span class="scene-range">This week</span></div>
      <div data-slot="stack">
        <us-composed-chart [series]="trendSeries" [data]="data()"></us-composed-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleRows(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly composedSeries = composedSeries
  protected readonly composedRows = composedRows
  protected readonly shuffleRows = shuffleRows
  protected readonly usdWhole = usdWhole
  protected readonly trendSeries = trendSeries
  protected readonly trendRows = trendRows
  protected readonly data = signal(trendRows)
}
