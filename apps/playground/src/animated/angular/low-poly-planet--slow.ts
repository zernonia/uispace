// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LowPolyPlanet } from '@registry-pro/angular/low-poly-planet'

@Component({
  selector: 'demo-low-poly-planet--slow',
  imports: [LowPolyPlanet],
  template: `
    <uv-low-poly-planet [speed]="0.3"><strong class="pro-label">Turn the world</strong></uv-low-poly-planet>
  `,
})
export class Example {

}
