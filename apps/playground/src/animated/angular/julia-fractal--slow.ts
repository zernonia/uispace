// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { JuliaFractal } from '@registry-pro/angular/julia-fractal'

@Component({
  selector: 'demo-julia-fractal--slow',
  imports: [JuliaFractal],
  template: `
    <us-julia-fractal [speed]="0.3"><strong class="pro-label">Reshape the set</strong></us-julia-fractal>
  `,
})
export class Example {

}
