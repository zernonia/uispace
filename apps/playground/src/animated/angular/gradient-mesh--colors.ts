// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GradientMesh } from '@registry-pro/angular/gradient-mesh'

@Component({
  selector: 'demo-gradient-mesh--colors',
  imports: [GradientMesh],
  template: `
    <uv-gradient-mesh [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Move around</strong></uv-gradient-mesh>
  `,
})
export class Example {

}
