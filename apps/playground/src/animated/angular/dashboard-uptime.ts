// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DashboardUptime } from '@registry/angular/dashboard-uptime'
import { services, latency } from '../items'

@Component({
  selector: 'demo-dashboard-uptime',
  imports: [DashboardUptime],
  template: `
    <uv-dashboard-uptime [heading]="'Status'" [subheading]="'Every service, the last ninety days.'" [services]="services" [latency]="latency"></uv-dashboard-uptime>
  `,
})
export class Example {
  protected readonly services = services
  protected readonly latency = latency
}
