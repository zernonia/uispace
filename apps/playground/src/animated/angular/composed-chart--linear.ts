// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ComposedChart } from '@registry/angular/composed-chart'
import { composedSeries, composedRows, shuffleRows, usdWhole } from '../items'

@Component({
  selector: 'demo-composed-chart--linear',
  imports: [ComposedChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Revenue, costs and profit</small><b>$212k</b></span><em class="scene-delta">↑ 14.2%</em><span class="scene-range">Jan – Aug</span></div>
      <div data-slot="stack">
        <us-composed-chart [series]="composedSeries" [data]="data()" [format]="usdWhole" [curve]="'linear'"></us-composed-chart>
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
  protected readonly data = signal(composedRows)
}
