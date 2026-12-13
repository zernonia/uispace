// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Voronoi } from '@registry-pro/angular/voronoi'

@Component({
  selector: 'demo-voronoi--colors',
  imports: [Voronoi],
  template: `
    <us-voronoi [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Find a cell</strong></us-voronoi>
  `,
})
export class Example {

}
