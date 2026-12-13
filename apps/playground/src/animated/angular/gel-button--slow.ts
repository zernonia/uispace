// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GelButton } from '@registry-pro/angular/gel-button'

@Component({
  selector: 'demo-gel-button--slow',
  imports: [GelButton],
  template: `
    <us-gel-button [speed]="0.3"><strong class="pro-label">Press me</strong></us-gel-button>
  `,
})
export class Example {

}
