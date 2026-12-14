// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDeliveryTracker, type DeliveryTrackerElement } from '@registry/web/delivery-tracker'
import { log } from '../../components/web/log'
import { courierRoute, deliveryStops, deliveryOrder } from '../items'

export function mount(root: HTMLElement) {
  defineDeliveryTracker()

  const el = document.createElement('us-delivery-tracker') as DeliveryTrackerElement
  const apply = () => {
    el.heading = 'Your order is on its way'
    el.subheading = 'Press play to follow the courier.'
    el.route = courierRoute
    el.stops = deliveryStops
    el.order = deliveryOrder
  }
  apply()

  el.addEventListener('delivered', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Delivered ${e.id}`)
  })
  root.append(el)
}
