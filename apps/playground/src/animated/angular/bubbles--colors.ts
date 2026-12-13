// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Bubbles } from '@registry/angular/bubbles'

@Component({
  selector: 'demo-bubbles--colors',
  imports: [Bubbles],
  template: `
    <us-bubbles [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="scene-label">Pop a bubble</strong></us-bubbles>
  `,
})
export class Example {

}
