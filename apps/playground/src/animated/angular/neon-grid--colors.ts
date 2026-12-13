// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NeonGrid } from '@registry/angular/neon-grid'

@Component({
  selector: 'demo-neon-grid--colors',
  imports: [NeonGrid],
  template: `
    <us-neon-grid [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="scene-label">Click the floor</strong></us-neon-grid>
  `,
})
export class Example {

}
