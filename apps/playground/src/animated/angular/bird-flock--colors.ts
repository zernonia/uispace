// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BirdFlock } from '@registry-pro/angular/bird-flock'

@Component({
  selector: 'demo-bird-flock--colors',
  imports: [BirdFlock],
  template: `
    <us-bird-flock [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Lead the flock</strong></us-bird-flock>
  `,
})
export class Example {

}
