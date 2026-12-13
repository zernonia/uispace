// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { UptimeBars } from '@registry/angular/uptime-bars'
import { services } from '../items'

@Component({
  selector: 'demo-uptime-bars',
  imports: [UptimeBars],
  template: `
    <us-uptime-bars [services]="services"></us-uptime-bars>
  `,
})
export class Example {
  protected readonly services = services
}
