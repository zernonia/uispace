// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Galaxy } from '@registry/angular/galaxy'

@Component({
  selector: 'demo-galaxy',
  imports: [Galaxy],
  template: `
    <uv-galaxy><strong class="scene-label">Tilt the disc</strong></uv-galaxy>
  `,
})
export class Example {

}
