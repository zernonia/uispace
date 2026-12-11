// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GridLayout } from '@registry/angular/grid-layout'
import { gridTiles } from '../items'

@Component({
  selector: 'demo-grid-layout',
  imports: [GridLayout],
  template: `
    <div class="demo-scene scene-canvas">
      <uv-grid-layout [items]="gridTiles" [cols]="6" [rowHeight]="76"></uv-grid-layout>
    </div>
  `,
})
export class Example {
  protected readonly gridTiles = gridTiles
}
