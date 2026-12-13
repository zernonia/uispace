// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RouteMap } from '@registry/angular/route-map'
import { useLog } from '../../components/angular/log'
import { deliveryRoutes, deliveryStops } from '../items'

@Component({
  selector: 'demo-route-map--quick',
  imports: [RouteMap],
  template: `
    <div class="demo-scene scene-map scene-tiles">
      <us-route-map [routes]="deliveryRoutes" [stops]="deliveryStops" [playback]="5" (select)="onSelect($event)" (arrive)="onArrive($event)"></us-route-map>
    </div>
  `,
})
export class Example {
  protected readonly deliveryRoutes = deliveryRoutes
  protected readonly deliveryStops = deliveryStops
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Route ${e.id}`)
  }
  protected onArrive(e: any) {
    this.log('Arrived')
  }
}
