// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NeonRings } from '@registry-pro/angular/neon-rings'

@Component({
  selector: 'demo-neon-rings--slow',
  imports: [NeonRings],
  template: `
    <uv-neon-rings [speed]="0.3"><strong class="pro-label">Send a pulse</strong></uv-neon-rings>
  `,
})
export class Example {

}
