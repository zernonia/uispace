// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DashboardContributions } from '@registry/angular/dashboard-contributions'
import { activity, languages } from '../items'

@Component({
  selector: 'demo-dashboard-contributions',
  imports: [DashboardContributions],
  template: `
    <uv-dashboard-contributions [heading]="'Contributions'" [subheading]="'Every day you shipped something.'" [days]="activity" [languages]="languages"></uv-dashboard-contributions>
  `,
})
export class Example {
  protected readonly activity = activity
  protected readonly languages = languages
}
