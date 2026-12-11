// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ScatterChart } from '@registry/angular/scatter-chart'
import { dealSeries, dealPoints, jiggle } from '../items'

@Component({
  selector: 'demo-scatter-chart--one-series',
  imports: [ScatterChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Deals closed vs lost</small><b>$2.4M</b></span><em class="scene-delta">↑ 9.2%</em><span class="scene-range">Pipeline, Q3</span></div>
      <div data-slot="stack">
        <uv-scatter-chart [series]="dealSeries.slice(0, 1)" [points]="points()" [xLabel]="'Days to close'" [yLabel]="'Deal size ($k)'"></uv-scatter-chart>
        <div data-slot="controls"><button type="button" (click)="points.set(jiggle(points()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly dealSeries = dealSeries
  protected readonly dealPoints = dealPoints
  protected readonly jiggle = jiggle
  protected readonly points = signal(dealPoints)
}
