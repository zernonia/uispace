// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Galaxy } from '@registry/angular/galaxy'

@Component({
  selector: 'demo-galaxy--slow',
  imports: [Galaxy],
  template: `
    <us-galaxy [speed]="0.3"><strong class="scene-label">Tilt the disc</strong></us-galaxy>
  `,
})
export class Example {

}
