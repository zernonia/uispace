// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Nebula } from '@registry-pro/angular/nebula'

@Component({
  selector: 'demo-nebula--slow',
  imports: [Nebula],
  template: `
    <uv-nebula [speed]="0.3"><strong class="pro-label">Hold for a star</strong></uv-nebula>
  `,
})
export class Example {

}
