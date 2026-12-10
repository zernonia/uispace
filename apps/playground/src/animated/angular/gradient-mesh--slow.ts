// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GradientMesh } from '@registry/angular/gradient-mesh'

@Component({
  selector: 'demo-gradient-mesh--slow',
  imports: [GradientMesh],
  template: `
    <uv-gradient-mesh [speed]="0.3"><strong class="scene-label">Move around</strong></uv-gradient-mesh>
  `,
})
export class Example {

}
