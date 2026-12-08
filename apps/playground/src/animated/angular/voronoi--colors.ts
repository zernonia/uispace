// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Voronoi } from '@registry-pro/angular/voronoi'

@Component({
  selector: 'demo-voronoi--colors',
  imports: [Voronoi],
  template: `
    <uv-voronoi [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Find a cell</strong></uv-voronoi>
  `,
})
export class Example {

}
