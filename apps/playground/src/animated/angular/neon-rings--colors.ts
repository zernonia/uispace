// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NeonRings } from '@registry-pro/angular/neon-rings'

@Component({
  selector: 'demo-neon-rings--colors',
  imports: [NeonRings],
  template: `
    <us-neon-rings [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Send a pulse</strong></us-neon-rings>
  `,
})
export class Example {

}
