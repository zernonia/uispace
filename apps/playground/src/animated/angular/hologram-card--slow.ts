// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HologramCard } from '@registry-pro/angular/hologram-card'

@Component({
  selector: 'demo-hologram-card--slow',
  imports: [HologramCard],
  template: `
    <us-hologram-card [speed]="0.3"><strong class="pro-label">Tilt the card</strong></us-hologram-card>
  `,
})
export class Example {

}
