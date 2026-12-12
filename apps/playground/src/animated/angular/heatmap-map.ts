// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeatmapMap } from '@registry/angular/heatmap-map'
import { useLog } from '../../components/angular/log'
import { quakes, magnitude } from '../items'

@Component({
  selector: 'demo-heatmap-map',
  imports: [HeatmapMap],
  template: `
    <div class="demo-scene scene-map scene-tiles">
      <uv-heatmap-map [points]="quakes" [label]="'Earthquakes'" [format]="magnitude" [globe]="true" (select)="onSelect($event)"></uv-heatmap-map>
    </div>
  `,
})
export class Example {
  protected readonly quakes = quakes
  protected readonly magnitude = magnitude
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Opened ${e.id}`)
  }
}
