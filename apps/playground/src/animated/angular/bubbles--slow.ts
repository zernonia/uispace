// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Bubbles } from '@registry/angular/bubbles'

@Component({
  selector: 'demo-bubbles--slow',
  imports: [Bubbles],
  template: `
    <us-bubbles [speed]="0.3"><strong class="scene-label">Pop a bubble</strong></us-bubbles>
  `,
})
export class Example {

}
