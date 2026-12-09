// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Constellation } from '@registry-pro/angular/constellation'

@Component({
  selector: 'demo-constellation',
  imports: [Constellation],
  template: `
    <uv-constellation><strong class="pro-label">Connect the stars</strong></uv-constellation>
  `,
})
export class Example {

}
