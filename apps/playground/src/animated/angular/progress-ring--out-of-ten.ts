// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ProgressRing } from '@registry/angular/progress-ring'

@Component({
  selector: 'demo-progress-ring--out-of-ten',
  imports: [ProgressRing],
  template: `
    <us-progress-ring [value]="value()" [max]="10"></us-progress-ring>
  `,
})
export class Example {
  protected readonly value = signal(7)
}
