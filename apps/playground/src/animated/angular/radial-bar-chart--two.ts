// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { RadialBarChart } from '@registry/angular/radial-bar-chart'
import { goals, shuffleGoals } from '../items'

@Component({
  selector: 'demo-radial-bar-chart--two',
  imports: [RadialBarChart],
  template: `
    <div class="demo-scene scene-chart scene-chart-narrow">
      <div class="scene-chart-head"><span><small>Quarterly goals</small><b>3 of 4</b></span><span class="scene-range">On track</span></div>
      <div data-slot="stack">
        <us-radial-bar-chart [data]="data()" [label]="'On track'"></us-radial-bar-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleGoals(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly goals = goals
  protected readonly shuffleGoals = shuffleGoals
  protected readonly data = signal(goals.slice(0, 2))
}
