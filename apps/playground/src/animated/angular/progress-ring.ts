// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ProgressRing } from '@registry/angular/progress-ring'

@Component({
  selector: 'demo-progress-ring',
  imports: [ProgressRing],
  template: `
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>Reading goal</b><small>12 books this year</small></span>
      <div data-slot="stack">
        <us-progress-ring [value]="value()"></us-progress-ring>
        <div data-slot="controls"><button type="button" (click)="value.set(Math.round(Math.random() * 100))">Shuffle</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly Math = Math
  protected readonly value = signal(42)
}
