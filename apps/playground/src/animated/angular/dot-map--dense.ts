// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { DotMap } from '@registry/angular/dot-map'
import { worldLand, liveVisitors, visit, wholeNumber } from '../items'

@Component({
  selector: 'demo-dot-map--dense',
  imports: [DotMap],
  template: `
    <div class="demo-scene scene-map scene-map-wide">
      <div data-slot="stack">
        <uv-dot-map [geo]="worldLand" [points]="points()" [label]="'Visitors right now'" [format]="wholeNumber" [spacing]="6" [top]="3"></uv-dot-map>
        <div data-slot="controls"><button type="button" (click)="points.set(visit(points()))">New visitor</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly worldLand = worldLand
  protected readonly liveVisitors = liveVisitors
  protected readonly visit = visit
  protected readonly wholeNumber = wholeNumber
  protected readonly points = signal(liveVisitors)
}
