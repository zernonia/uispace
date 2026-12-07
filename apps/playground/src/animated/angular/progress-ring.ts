// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ProgressRing } from '@registry/angular/progress-ring'

@Component({
  selector: 'demo-progress-ring',
  imports: [ProgressRing],
  template: `
    <div data-slot="stack">
      <uv-progress-ring [value]="value()"></uv-progress-ring>
      <div data-slot="controls"><button type="button" (click)="value.set(Math.round(Math.random() * 100))">Shuffle</button></div>
    </div>
  `,
})
export class Example {
  protected readonly Math = Math
  protected readonly value = signal(42)
}
