// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Bubbles } from '@registry-pro/angular/bubbles'

@Component({
  selector: 'demo-bubbles--slow',
  imports: [Bubbles],
  template: `
    <uv-bubbles [speed]="0.3"><strong class="pro-label">Pop a bubble</strong></uv-bubbles>
  `,
})
export class Example {

}
