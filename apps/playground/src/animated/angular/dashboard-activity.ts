// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DashboardActivity } from '@registry/angular/dashboard-activity'
import { activityFeed, incomingActivity } from '../items'

@Component({
  selector: 'demo-dashboard-activity',
  imports: [DashboardActivity],
  template: `
    <uv-dashboard-activity [items]="activityFeed" [incoming]="incomingActivity"></uv-dashboard-activity>
  `,
})
export class Example {
  protected readonly activityFeed = activityFeed
  protected readonly incomingActivity = incomingActivity
}
