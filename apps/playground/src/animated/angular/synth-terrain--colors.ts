// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SynthTerrain } from '@registry-pro/angular/synth-terrain'

@Component({
  selector: 'demo-synth-terrain--colors',
  imports: [SynthTerrain],
  template: `
    <us-synth-terrain [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Hold to speed up</strong></us-synth-terrain>
  `,
})
export class Example {

}
