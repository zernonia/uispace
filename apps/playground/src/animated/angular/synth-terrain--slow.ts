// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SynthTerrain } from '@registry-pro/angular/synth-terrain'

@Component({
  selector: 'demo-synth-terrain--slow',
  imports: [SynthTerrain],
  template: `
    <uv-synth-terrain [speed]="0.3"><strong class="pro-label">Hold to speed up</strong></uv-synth-terrain>
  `,
})
export class Example {

}
