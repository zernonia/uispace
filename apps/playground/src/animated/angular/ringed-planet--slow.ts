// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RingedPlanet } from '@registry-pro/angular/ringed-planet'

@Component({
  selector: 'demo-ringed-planet--slow',
  imports: [RingedPlanet],
  template: `
    <us-ringed-planet [speed]="0.3"><strong class="pro-label">Tilt the rings</strong></us-ringed-planet>
  `,
})
export class Example {

}
