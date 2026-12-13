// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { IridescentKnot } from '@registry-pro/angular/iridescent-knot'

@Component({
  selector: 'demo-iridescent-knot--colors',
  imports: [IridescentKnot],
  template: `
    <us-iridescent-knot [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Hold to spin</strong></us-iridescent-knot>
  `,
})
export class Example {

}
