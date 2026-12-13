// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DitherGradient } from '@registry-pro/angular/dither-gradient'

@Component({
  selector: 'demo-dither-gradient--slow',
  imports: [DitherGradient],
  template: `
    <us-dither-gradient [speed]="0.3"><strong class="pro-label">Shine a light</strong></us-dither-gradient>
  `,
})
export class Example {

}
