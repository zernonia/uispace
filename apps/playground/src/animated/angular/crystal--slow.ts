// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Crystal } from '@registry-pro/angular/crystal'

@Component({
  selector: 'demo-crystal--slow',
  imports: [Crystal],
  template: `
    <uv-crystal [speed]="0.3"><strong class="pro-label">Hold to spin</strong></uv-crystal>
  `,
})
export class Example {

}
