// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LogisticsNetwork } from '@registry/angular/logistics-network'
import { usLand, usHubs, usLanes, networkFigures } from '../items'

@Component({
  selector: 'demo-logistics-network',
  imports: [LogisticsNetwork],
  template: `
    <us-logistics-network [heading]="'Freight network'" [subheading]="'Shipments between our hubs this week.'" [geo]="usLand" [hubs]="usHubs" [lanes]="usLanes" [figures]="networkFigures"></us-logistics-network>
  `,
})
export class Example {
  protected readonly usLand = usLand
  protected readonly usHubs = usHubs
  protected readonly usLanes = usLanes
  protected readonly networkFigures = networkFigures
}
