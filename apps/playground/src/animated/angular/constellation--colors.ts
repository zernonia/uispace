// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Constellation } from '@registry/angular/constellation'

@Component({
  selector: 'demo-constellation--colors',
  imports: [Constellation],
  template: `
    <us-constellation [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="scene-label">Connect the stars</strong></us-constellation>
  `,
})
export class Example {

}
