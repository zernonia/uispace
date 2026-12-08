// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { RadarChart } from '@registry/angular/radar-chart'
import { skillSeries, skillRows, shuffleRows } from '../items'

@Component({
  selector: 'demo-radar-chart',
  imports: [RadarChart],
  template: `
    <div data-slot="stack">
      <uv-radar-chart [series]="skillSeries" [data]="data()" [max]="100"></uv-radar-chart>
      <div data-slot="controls"><button type="button" (click)="data.set(shuffleRows(data()))">New data</button></div>
    </div>
  `,
})
export class Example {
  protected readonly skillSeries = skillSeries
  protected readonly skillRows = skillRows
  protected readonly shuffleRows = shuffleRows
  protected readonly data = signal(skillRows)
}
