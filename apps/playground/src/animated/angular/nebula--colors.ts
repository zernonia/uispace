// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Nebula } from '@registry-pro/angular/nebula'

@Component({
  selector: 'demo-nebula--colors',
  imports: [Nebula],
  template: `
    <uv-nebula [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Hold for a star</strong></uv-nebula>
  `,
})
export class Example {

}
