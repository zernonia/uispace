// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Galaxy } from '@registry-pro/angular/galaxy'

@Component({
  selector: 'demo-galaxy--slow',
  imports: [Galaxy],
  template: `
    <uv-galaxy [speed]="0.3"><strong class="pro-label">Tilt the disc</strong></uv-galaxy>
  `,
})
export class Example {

}
