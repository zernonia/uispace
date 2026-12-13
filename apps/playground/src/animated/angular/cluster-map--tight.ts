// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ClusterMap } from '@registry/angular/cluster-map'
import { useLog } from '../../components/angular/log'
import { quakes, magnitude } from '../items'

@Component({
  selector: 'demo-cluster-map--tight',
  imports: [ClusterMap],
  template: `
    <div class="demo-scene scene-map scene-tiles">
      <us-cluster-map [points]="quakes" [label]="'Earthquakes'" [format]="magnitude" [radius]="30" (select)="onSelect($event)"></us-cluster-map>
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
