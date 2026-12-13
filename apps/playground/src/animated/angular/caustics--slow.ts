// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Caustics } from '@registry-pro/angular/caustics'

@Component({
  selector: 'demo-caustics--slow',
  imports: [Caustics],
  template: `
    <us-caustics [speed]="0.3"><strong class="pro-label">Drag a ripple</strong></us-caustics>
  `,
})
export class Example {

}
