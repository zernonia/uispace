// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HologramCard } from '@registry-pro/angular/hologram-card'

@Component({
  selector: 'demo-hologram-card--colors',
  imports: [HologramCard],
  template: `
    <uv-hologram-card [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Tilt the card</strong></uv-hologram-card>
  `,
})
export class Example {

}
