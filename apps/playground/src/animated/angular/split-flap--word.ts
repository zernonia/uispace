// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { SplitFlap } from '@registry/angular/split-flap'
import { boards, boardHello } from '../items'

@Component({
  selector: 'demo-split-flap--word',
  imports: [SplitFlap],
  template: `
    <us-split-flap [lines]="boardHello" [label]="'Greeting'"></us-split-flap>
  `,
})
export class Example {
  protected readonly boards = boards
  protected readonly boardHello = boardHello
  protected readonly at = signal(0)
}
