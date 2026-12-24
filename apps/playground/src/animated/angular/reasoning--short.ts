// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Reasoning } from '@registry/angular/reasoning'
import { thought, shortThought } from '../items'

@Component({
  selector: 'demo-reasoning--short',
  imports: [Reasoning],
  template: `
    <div class="demo-scene scene-answer">
      <p class="scene-ask">Why does the motion feel the same everywhere?</p>
      <div data-slot="stack">
        <us-reasoning [text]="shortThought" [streaming]="streaming()"></us-reasoning>
        <div data-slot="controls"><button type="button" (click)="streaming.set(!streaming())">Toggle streaming</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly thought = thought
  protected readonly shortThought = shortThought
  protected readonly streaming = signal(true)
}
