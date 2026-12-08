// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Caustics } from '@registry-pro/angular/caustics'

@Component({
  selector: 'demo-caustics--slow',
  imports: [Caustics],
  template: `
    <uv-caustics [speed]="0.3"><strong class="pro-label">Drag a ripple</strong></uv-caustics>
  `,
})
export class Example {

}
