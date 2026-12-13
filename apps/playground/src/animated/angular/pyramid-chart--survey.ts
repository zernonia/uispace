// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { PyramidChart } from '@registry/angular/pyramid-chart'
import { populationRows, shufflePairs, surveyRows } from '../items'

@Component({
  selector: 'demo-pyramid-chart--survey',
  imports: [PyramidChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>How do you rate us?</small><b>277 agree</b></span><span class="scene-range">Survey, 388 answers</span></div>
      <div data-slot="stack">
        <us-pyramid-chart [data]="data()" [left]="'Disagree'" [right]="'Agree'"></us-pyramid-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shufflePairs(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly populationRows = populationRows
  protected readonly shufflePairs = shufflePairs
  protected readonly surveyRows = surveyRows
  protected readonly data = signal(surveyRows)
}
