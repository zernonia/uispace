// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GeojsonMap } from '@registry/angular/geojson-map'
import { useLog } from '../../components/angular/log'
import { deliveryZones, zoneKinds } from '../items'

@Component({
  selector: 'demo-geojson-map',
  imports: [GeojsonMap],
  template: `
    <div class="demo-scene scene-map scene-tiles">
      <uv-geojson-map [data]="deliveryZones" [kinds]="zoneKinds" (select)="onSelect($event)"></uv-geojson-map>
    </div>
  `,
})
export class Example {
  protected readonly deliveryZones = deliveryZones
  protected readonly zoneKinds = zoneKinds
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Opened ${e.id}`)
  }
}
