// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DitherGradient } from '@registry-pro/angular/dither-gradient'

@Component({
  selector: 'demo-dither-gradient--colors',
  imports: [DitherGradient],
  template: `
    <uv-dither-gradient [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Shine a light</strong></uv-dither-gradient>
  `,
})
export class Example {

}
