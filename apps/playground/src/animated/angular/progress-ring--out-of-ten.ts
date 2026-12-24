// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ProgressRing } from '@registry/angular/progress-ring'

@Component({
  selector: 'demo-progress-ring--out-of-ten',
  imports: [ProgressRing],
  template: `
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>Reading goal</b><small>12 books this year</small></span>
      <us-progress-ring [value]="value()" [max]="10"></us-progress-ring>
    </div>
  `,
})
export class Example {
  protected readonly value = signal(7)
}
