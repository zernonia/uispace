// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GradientMesh } from '@registry/angular/gradient-mesh'

@Component({
  selector: 'demo-gradient-mesh--colors',
  imports: [GradientMesh],
  template: `
    <us-gradient-mesh [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="scene-label">Move around</strong></us-gradient-mesh>
  `,
})
export class Example {

}
