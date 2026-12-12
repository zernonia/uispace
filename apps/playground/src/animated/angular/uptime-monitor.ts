// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { UptimeMonitor } from '@registry/angular/uptime-monitor'
import { useLog } from '../../components/angular/log'
import { edgeRegions } from '../items'

@Component({
  selector: 'demo-uptime-monitor',
  imports: [UptimeMonitor],
  template: `
    <uv-uptime-monitor [heading]="'Edge network status'" [subheading]="'Every location, its health and how fast it answers.'" [regions]="edgeRegions" (select)="onSelect($event)"></uv-uptime-monitor>
  `,
})
export class Example {
  protected readonly edgeRegions = edgeRegions
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Location: ${e.id}`)
  }
}
