// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { BoxPlotChart } from '@registry/angular/box-plot-chart'
import { responseTimes, shuffleGroups, millis } from '../items'

@Component({
  selector: 'demo-box-plot-chart',
  imports: [BoxPlotChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Response time by endpoint</small><b>p50 214 ms</b></span><span class="scene-range">Last hour</span></div>
      <div data-slot="stack">
        <us-box-plot-chart [data]="data()" [label]="'Milliseconds, 40 requests each'" [format]="millis"></us-box-plot-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleGroups(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly responseTimes = responseTimes
  protected readonly shuffleGroups = shuffleGroups
  protected readonly millis = millis
  protected readonly data = signal(responseTimes)
}
