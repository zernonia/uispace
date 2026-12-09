// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Constellation } from '@registry-pro/angular/constellation'

@Component({
  selector: 'demo-constellation--colors',
  imports: [Constellation],
  template: `
    <uv-constellation [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Connect the stars</strong></uv-constellation>
  `,
})
export class Example {

}
