// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DitherGradient } from '@registry-pro/angular/dither-gradient'

@Component({
  selector: 'demo-dither-gradient--colors',
  imports: [DitherGradient],
  template: `
    <us-dither-gradient [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Shine a light</strong></us-dither-gradient>
  `,
})
export class Example {

}
