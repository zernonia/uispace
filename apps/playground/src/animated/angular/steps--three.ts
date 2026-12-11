// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Steps } from '@registry/angular/steps'
import { stepsList } from '../items'

@Component({
  selector: 'demo-steps--three',
  imports: [Steps],
  template: `
    <div data-slot="stack">
      <uv-steps [items]="stepsList.slice(0, 3)" [current]="current()"></uv-steps>
      <div data-slot="controls"><button type="button" (click)="current.set(Math.max(0, current() - 1))">Back</button><button type="button" (click)="current.set(Math.min(2, current() + 1))">Next</button></div>
    </div>
  `,
})
export class Example {
  protected readonly Math = Math
  protected readonly stepsList = stepsList
  protected readonly current = signal(1)
}
