// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ScatterChart } from '@registry/angular/scatter-chart'
import { dealSeries, dealPoints, jiggle } from '../items'

@Component({
  selector: 'demo-scatter-chart',
  imports: [ScatterChart],
  template: `
    <div data-slot="stack">
      <uv-scatter-chart [series]="dealSeries" [points]="points()" [xLabel]="'Days to close'" [yLabel]="'Deal size ($k)'"></uv-scatter-chart>
      <div data-slot="controls"><button type="button" (click)="points.set(jiggle(points()))">New data</button></div>
    </div>
  `,
})
export class Example {
  protected readonly dealSeries = dealSeries
  protected readonly dealPoints = dealPoints
  protected readonly jiggle = jiggle
  protected readonly points = signal(dealPoints)
}
