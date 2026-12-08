// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Status } from '@registry/angular/status'
import { cycle, statuses } from '../items'

@Component({
  selector: 'demo-status--custom',
  imports: [Status],
  template: `
    <uv-status [status]="status()" [label]="'Slow API responses'"></uv-status>
  `,
})
export class Example {
  protected readonly cycle = cycle
  protected readonly statuses = statuses
  protected readonly status = signal('degraded')
}
