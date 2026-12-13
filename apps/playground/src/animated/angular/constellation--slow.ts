// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Constellation } from '@registry/angular/constellation'

@Component({
  selector: 'demo-constellation--slow',
  imports: [Constellation],
  template: `
    <us-constellation [speed]="0.3"><strong class="scene-label">Connect the stars</strong></us-constellation>
  `,
})
export class Example {

}
