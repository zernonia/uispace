// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BlackHole } from '@registry-pro/angular/black-hole'

@Component({
  selector: 'demo-black-hole--slow',
  imports: [BlackHole],
  template: `
    <uv-black-hole [speed]="0.3"><strong class="pro-label">Hold to feed it</strong></uv-black-hole>
  `,
})
export class Example {

}
