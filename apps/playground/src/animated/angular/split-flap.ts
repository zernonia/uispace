// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { SplitFlap } from '@registry/angular/split-flap'
import { boards } from '../items'

@Component({
  selector: 'demo-split-flap',
  imports: [SplitFlap],
  template: `
    <div data-slot="stack">
      <us-split-flap [lines]="boards[at()]" [label]="'Departures'"></us-split-flap>
      <div data-slot="controls"><button type="button" (click)="at.set(at() === 0 ? 1 : 0)">Next departures</button></div>
    </div>
  `,
})
export class Example {
  protected readonly boards = boards
  protected readonly at = signal(0)
}
