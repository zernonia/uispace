// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DashboardGoals } from '@registry/angular/dashboard-goals'
import { quarterGoals, gaugeZones } from '../items'

@Component({
  selector: 'demo-dashboard-goals',
  imports: [DashboardGoals],
  template: `
    <uv-dashboard-goals [heading]="'This quarter'" [subheading]="'Four goals, one score.'" [goals]="quarterGoals" [score]="78" [zones]="gaugeZones"></uv-dashboard-goals>
  `,
})
export class Example {
  protected readonly quarterGoals = quarterGoals
  protected readonly gaugeZones = gaugeZones
}
