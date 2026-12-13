// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { PyramidChart } from '@registry/angular/pyramid-chart'
import { populationRows, shufflePairs } from '../items'

@Component({
  selector: 'demo-pyramid-chart',
  imports: [PyramidChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Population by age</small><b>8.9k</b></span><span class="scene-range">Census 2026</span></div>
      <div data-slot="stack">
        <us-pyramid-chart [data]="data()" [left]="'Men'" [right]="'Women'"></us-pyramid-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shufflePairs(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly populationRows = populationRows
  protected readonly shufflePairs = shufflePairs
  protected readonly data = signal(populationRows)
}
