// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { RadarChart } from '@registry/angular/radar-chart'
import { skillSeries, skillRows, shuffleRows } from '../items'

@Component({
  selector: 'demo-radar-chart--one',
  imports: [RadarChart],
  template: `
    <div class="demo-scene scene-chart scene-chart-narrow">
      <div class="scene-chart-head"><span><small>Team skills</small><b>82 / 100</b></span><em class="scene-delta">↑ 5</em><span class="scene-range">vs industry</span></div>
      <div data-slot="stack">
        <us-radar-chart [series]="skillSeries.slice(0, 1)" [data]="data()" [max]="100"></us-radar-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleRows(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly skillSeries = skillSeries
  protected readonly skillRows = skillRows
  protected readonly shuffleRows = shuffleRows
  protected readonly data = signal(skillRows)
}
