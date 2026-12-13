// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LowPolyPlanet } from '@registry-pro/angular/low-poly-planet'

@Component({
  selector: 'demo-low-poly-planet--colors',
  imports: [LowPolyPlanet],
  template: `
    <us-low-poly-planet [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Turn the world</strong></us-low-poly-planet>
  `,
})
export class Example {

}
