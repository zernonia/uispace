// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { StatsCounters } from '@registry/angular/stats-counters'
import { statList } from '../items'

@Component({
  selector: 'demo-stats-counters',
  imports: [StatsCounters],
  template: `
    <uv-stats-counters [heading]="'Numbers that matter'" [subtitle]="'What teams see in their first quarter.'" [items]="statList"></uv-stats-counters>
  `,
})
export class Example {
  protected readonly statList = statList
}
