// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Orrery } from '@registry-pro/angular/orrery'

@Component({
  selector: 'demo-orrery',
  imports: [Orrery],
  template: `
    <uv-orrery><strong class="pro-label">Wind it up</strong></uv-orrery>
  `,
})
export class Example {

}
