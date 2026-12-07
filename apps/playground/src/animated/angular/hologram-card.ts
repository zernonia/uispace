// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HologramCard } from '@registry-pro/angular/hologram-card'

@Component({
  selector: 'demo-hologram-card',
  imports: [HologramCard],
  template: `
    <uv-hologram-card><strong class="pro-label">Tilt the card</strong></uv-hologram-card>
  `,
})
export class Example {

}
