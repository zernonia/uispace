// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TiltCard } from '@registry/angular/tilt-card'

@Component({
  selector: 'demo-tilt-card--strong',
  imports: [TiltCard],
  template: `
    <us-tilt-card [max]="22"><div class="tilt-demo"><small>Membership</small><strong>uispace Team</strong><span>•••• 2027</span></div></us-tilt-card>
  `,
})
export class Example {

}
