// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { RadialBarChart } from '@registry/angular/radial-bar-chart'
import { goals, shuffleGoals } from '../items'

@Component({
  selector: 'demo-radial-bar-chart',
  imports: [RadialBarChart],
  template: `
    <div data-slot="stack">
      <uv-radial-bar-chart [data]="data()" [label]="'On track'"></uv-radial-bar-chart>
      <div data-slot="controls"><button type="button" (click)="data.set(shuffleGoals(data()))">New data</button></div>
    </div>
  `,
})
export class Example {
  protected readonly goals = goals
  protected readonly shuffleGoals = shuffleGoals
  protected readonly data = signal(goals)
}
