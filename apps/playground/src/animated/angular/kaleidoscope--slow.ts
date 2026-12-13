// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Kaleidoscope } from '@registry-pro/angular/kaleidoscope'

@Component({
  selector: 'demo-kaleidoscope--slow',
  imports: [Kaleidoscope],
  template: `
    <us-kaleidoscope [speed]="0.3"><strong class="pro-label">Hold for more</strong></us-kaleidoscope>
  `,
})
export class Example {

}
