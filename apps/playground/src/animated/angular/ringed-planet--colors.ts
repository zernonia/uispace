// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RingedPlanet } from '@registry-pro/angular/ringed-planet'

@Component({
  selector: 'demo-ringed-planet--colors',
  imports: [RingedPlanet],
  template: `
    <us-ringed-planet [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Tilt the rings</strong></us-ringed-planet>
  `,
})
export class Example {

}
