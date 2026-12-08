// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Voronoi } from '@registry-pro/angular/voronoi'

@Component({
  selector: 'demo-voronoi--slow',
  imports: [Voronoi],
  template: `
    <uv-voronoi [speed]="0.3"><strong class="pro-label">Find a cell</strong></uv-voronoi>
  `,
})
export class Example {

}
