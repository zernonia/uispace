// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NeonGrid } from '@registry/angular/neon-grid'

@Component({
  selector: 'demo-neon-grid--slow',
  imports: [NeonGrid],
  template: `
    <uv-neon-grid [speed]="0.3"><strong class="scene-label">Click the floor</strong></uv-neon-grid>
  `,
})
export class Example {

}
