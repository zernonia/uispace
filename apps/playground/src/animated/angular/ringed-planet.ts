// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RingedPlanet } from '@registry-pro/angular/ringed-planet'

@Component({
  selector: 'demo-ringed-planet',
  imports: [RingedPlanet],
  template: `
    <uv-ringed-planet><strong class="pro-label">Tilt the rings</strong></uv-ringed-planet>
  `,
})
export class Example {

}
