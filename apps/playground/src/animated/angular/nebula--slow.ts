// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Nebula } from '@registry/angular/nebula'

@Component({
  selector: 'demo-nebula--slow',
  imports: [Nebula],
  template: `
    <us-nebula [speed]="0.3"><strong class="scene-label">Hold for a star</strong></us-nebula>
  `,
})
export class Example {

}
