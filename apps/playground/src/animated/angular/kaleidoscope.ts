// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Kaleidoscope } from '@registry-pro/angular/kaleidoscope'

@Component({
  selector: 'demo-kaleidoscope',
  imports: [Kaleidoscope],
  template: `
    <uv-kaleidoscope><strong class="pro-label">Hold for more</strong></uv-kaleidoscope>
  `,
})
export class Example {

}
