// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Tornado } from '@registry-pro/angular/tornado'

@Component({
  selector: 'demo-tornado--slow',
  imports: [Tornado],
  template: `
    <us-tornado [speed]="0.3"><strong class="pro-label">Steer the storm</strong></us-tornado>
  `,
})
export class Example {

}
