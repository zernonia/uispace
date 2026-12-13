// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { UptimeBars } from '@registry/angular/uptime-bars'
import { services, servicesGood } from '../items'

@Component({
  selector: 'demo-uptime-bars--all-good',
  imports: [UptimeBars],
  template: `
    <us-uptime-bars [services]="servicesGood"></us-uptime-bars>
  `,
})
export class Example {
  protected readonly services = services
  protected readonly servicesGood = servicesGood
}
