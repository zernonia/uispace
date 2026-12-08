// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { JuliaFractal } from '@registry-pro/angular/julia-fractal'

@Component({
  selector: 'demo-julia-fractal',
  imports: [JuliaFractal],
  template: `
    <uv-julia-fractal><strong class="pro-label">Reshape the set</strong></uv-julia-fractal>
  `,
})
export class Example {

}
