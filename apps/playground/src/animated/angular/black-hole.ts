// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BlackHole } from '@registry-pro/angular/black-hole'

@Component({
  selector: 'demo-black-hole',
  imports: [BlackHole],
  template: `
    <us-black-hole><strong class="pro-label">Hold to feed it</strong></us-black-hole>
  `,
})
export class Example {

}
