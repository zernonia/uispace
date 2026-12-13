// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BreathingSphere } from '@registry-pro/angular/breathing-sphere'

@Component({
  selector: 'demo-breathing-sphere',
  imports: [BreathingSphere],
  template: `
    <us-breathing-sphere><strong class="pro-label">Hover to reach</strong></us-breathing-sphere>
  `,
})
export class Example {

}
