// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DeliveryTracker } from '@registry/angular/delivery-tracker'
import { useLog } from '../../components/angular/log'
import { courierRoute, deliveryStops, deliveryOrder } from '../items'

@Component({
  selector: 'demo-delivery-tracker',
  imports: [DeliveryTracker],
  template: `
    <uv-delivery-tracker [heading]="'Your order is on its way'" [subheading]="'Press play to follow the courier.'" [route]="courierRoute" [stops]="deliveryStops" [order]="deliveryOrder" (delivered)="onDelivered($event)"></uv-delivery-tracker>
  `,
})
export class Example {
  protected readonly courierRoute = courierRoute
  protected readonly deliveryStops = deliveryStops
  protected readonly deliveryOrder = deliveryOrder
  protected readonly log = useLog()
  protected onDelivered(e: any) {
    this.log(`Delivered ${e.id}`)
  }
}
