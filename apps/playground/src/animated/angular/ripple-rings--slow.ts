// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RippleRings } from '@registry/angular/ripple-rings'

@Component({
  selector: 'demo-ripple-rings--slow',
  imports: [RippleRings],
  template: `
    <us-ripple-rings [speed]="0.3"><strong class="scene-label">Click the water</strong></us-ripple-rings>
  `,
})
export class Example {

}
