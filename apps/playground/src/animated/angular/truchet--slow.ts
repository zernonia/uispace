// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Truchet } from '@registry-pro/angular/truchet'

@Component({
  selector: 'demo-truchet--slow',
  imports: [Truchet],
  template: `
    <uv-truchet [speed]="0.3"><strong class="pro-label">Rewire the maze</strong></uv-truchet>
  `,
})
export class Example {

}
