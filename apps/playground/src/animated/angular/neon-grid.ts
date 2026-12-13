// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NeonGrid } from '@registry/angular/neon-grid'

@Component({
  selector: 'demo-neon-grid',
  imports: [NeonGrid],
  template: `
    <us-neon-grid><strong class="scene-label">Click the floor</strong></us-neon-grid>
  `,
})
export class Example {

}
