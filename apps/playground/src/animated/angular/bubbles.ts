// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Bubbles } from '@registry-pro/angular/bubbles'

@Component({
  selector: 'demo-bubbles',
  imports: [Bubbles],
  template: `
    <uv-bubbles><strong class="pro-label">Pop a bubble</strong></uv-bubbles>
  `,
})
export class Example {

}
