// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { BoxPlotChart } from '@registry/angular/box-plot-chart'
import { responseTimes, shuffleGroups, millis, scoreBoxes } from '../items'

@Component({
  selector: 'demo-box-plot-chart--five',
  imports: [BoxPlotChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Review scores</small><b>Median 69</b></span><span class="scene-range">Spring cohort</span></div>
      <div data-slot="stack">
        <uv-box-plot-chart [data]="data()" [label]="'Review scores out of 100'"></uv-box-plot-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleGroups(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly responseTimes = responseTimes
  protected readonly shuffleGroups = shuffleGroups
  protected readonly millis = millis
  protected readonly scoreBoxes = scoreBoxes
  protected readonly data = signal(scoreBoxes)
}
