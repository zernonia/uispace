// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { RangeAreaChart } from '@registry/angular/range-area-chart'
import { temperatures, celsius, shuffleRanges, salesForecast } from '../items'

@Component({
  selector: 'demo-range-area-chart--forecast',
  imports: [RangeAreaChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Sales forecast</small><b>$2.1k</b></span><span class="scene-range">Next ten weeks</span></div>
      <div data-slot="stack">
        <us-range-area-chart [data]="data()" [label]="'Forecast'"></us-range-area-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleRanges(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly temperatures = temperatures
  protected readonly celsius = celsius
  protected readonly shuffleRanges = shuffleRanges
  protected readonly salesForecast = salesForecast
  protected readonly data = signal(salesForecast)
}
