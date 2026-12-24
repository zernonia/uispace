// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Status } from '@registry/angular/status'
import { cycle, statuses } from '../items'

@Component({
  selector: 'demo-status--custom',
  imports: [Status],
  template: `
    <div class="demo-scene scene-people">
      <span class="scene-icon scene-icon-api">⚡</span><span class="scene-who"><b>API gateway</b><small>eu-west · 99.98% this month</small></span>
      <us-status [status]="status()" [label]="'Slow API responses'"></us-status>
      <span class="scene-icon scene-icon-hook">🪝</span><span class="scene-who"><b>Webhooks</b><small>us-east · 100% this month</small></span><span class="scene-pill">Online</span>
    </div>
  `,
})
export class Example {
  protected readonly cycle = cycle
  protected readonly statuses = statuses
  protected readonly status = signal('degraded')
}
