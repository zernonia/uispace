// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DashboardFunnel } from '@registry/angular/dashboard-funnel'
import { signupFunnel, signupSources } from '../items'

@Component({
  selector: 'demo-dashboard-funnel',
  imports: [DashboardFunnel],
  template: `
    <uv-dashboard-funnel [heading]="'From visit to paid'" [subheading]="'Where people come from, and where they leave.'" [steps]="signupFunnel" [sources]="signupSources"></uv-dashboard-funnel>
  `,
})
export class Example {
  protected readonly signupFunnel = signupFunnel
  protected readonly signupSources = signupSources
}
