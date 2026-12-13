// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FlipClock } from '@registry/angular/flip-clock'

@Component({
  selector: 'demo-flip-clock--countdown',
  imports: [FlipClock],
  template: `
    <us-flip-clock [to]="Date.now() + 3600000"></us-flip-clock>
  `,
})
export class Example {
  protected readonly Date = Date
}
