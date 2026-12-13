// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Hourglass } from '@registry-pro/angular/hourglass'

@Component({
  selector: 'demo-hourglass--slow',
  imports: [Hourglass],
  template: `
    <us-hourglass [speed]="0.3"><strong class="pro-label">Flip time</strong></us-hourglass>
  `,
})
export class Example {

}
