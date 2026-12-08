// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { IridescentKnot } from '@registry-pro/angular/iridescent-knot'

@Component({
  selector: 'demo-iridescent-knot--slow',
  imports: [IridescentKnot],
  template: `
    <uv-iridescent-knot [speed]="0.3"><strong class="pro-label">Hold to spin</strong></uv-iridescent-knot>
  `,
})
export class Example {

}
