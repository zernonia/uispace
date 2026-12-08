// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { JuliaFractal } from '@registry-pro/angular/julia-fractal'

@Component({
  selector: 'demo-julia-fractal--colors',
  imports: [JuliaFractal],
  template: `
    <uv-julia-fractal [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Reshape the set</strong></uv-julia-fractal>
  `,
})
export class Example {

}
