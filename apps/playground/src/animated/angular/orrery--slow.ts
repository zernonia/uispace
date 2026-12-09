// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Orrery } from '@registry-pro/angular/orrery'

@Component({
  selector: 'demo-orrery--slow',
  imports: [Orrery],
  template: `
    <uv-orrery [speed]="0.3"><strong class="pro-label">Wind it up</strong></uv-orrery>
  `,
})
export class Example {

}
