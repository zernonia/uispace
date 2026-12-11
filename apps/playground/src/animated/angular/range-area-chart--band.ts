// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { RangeAreaChart } from '@registry/angular/range-area-chart'
import { temperatures, celsius, shuffleRanges, bandOnly } from '../items'

@Component({
  selector: 'demo-range-area-chart--band',
  imports: [RangeAreaChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Lisbon, daily range</small><b>8° – 28°</b></span><span class="scene-range">Lows and highs</span></div>
      <div data-slot="stack">
        <uv-range-area-chart [data]="data()" [label]="'Average'" [format]="celsius"></uv-range-area-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleRanges(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly temperatures = temperatures
  protected readonly celsius = celsius
  protected readonly shuffleRanges = shuffleRanges
  protected readonly bandOnly = bandOnly
  protected readonly data = signal(bandOnly)
}
