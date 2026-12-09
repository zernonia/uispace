// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GelButton } from '@registry-pro/angular/gel-button'

@Component({
  selector: 'demo-gel-button--slow',
  imports: [GelButton],
  template: `
    <uv-gel-button [speed]="0.3"><strong class="pro-label">Press me</strong></uv-gel-button>
  `,
})
export class Example {

}
