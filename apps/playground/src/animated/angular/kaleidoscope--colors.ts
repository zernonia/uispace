// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Kaleidoscope } from '@registry-pro/angular/kaleidoscope'

@Component({
  selector: 'demo-kaleidoscope--colors',
  imports: [Kaleidoscope],
  template: `
    <uv-kaleidoscope [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Hold for more</strong></uv-kaleidoscope>
  `,
})
export class Example {

}
