// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Crystal } from '@registry-pro/angular/crystal'

@Component({
  selector: 'demo-crystal',
  imports: [Crystal],
  template: `
    <uv-crystal><strong class="pro-label">Hold to spin</strong></uv-crystal>
  `,
})
export class Example {

}
