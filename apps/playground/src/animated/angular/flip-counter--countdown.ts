// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { FlipCounter } from '@registry/angular/flip-counter'
import { newYear } from '../items'

@Component({
  selector: 'demo-flip-counter--countdown',
  imports: [FlipCounter],
  template: `
    <div class="demo-scene scene-flips">
      <span class="scene-who"><b>Until the new year</b><small>By this device’s clock</small></span>
      <us-flip-counter [label]="'Until the new year'" [to]="newYear"></us-flip-counter>
    </div>
  `,
})
export class Example {
  protected readonly newYear = newYear
  protected readonly raised = signal(18460)
}
