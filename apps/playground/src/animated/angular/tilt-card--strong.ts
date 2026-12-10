// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TiltCard } from '@registry/angular/tilt-card'

@Component({
  selector: 'demo-tilt-card--strong',
  imports: [TiltCard],
  template: `
    <uv-tilt-card [max]="22"><div class="tilt-demo"><small>Membership</small><strong>uiverse Team</strong><span>•••• 2027</span></div></uv-tilt-card>
  `,
})
export class Example {

}
