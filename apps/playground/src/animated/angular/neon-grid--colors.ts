// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NeonGrid } from '@registry-pro/angular/neon-grid'

@Component({
  selector: 'demo-neon-grid--colors',
  imports: [NeonGrid],
  template: `
    <uv-neon-grid [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Click the floor</strong></uv-neon-grid>
  `,
})
export class Example {

}
