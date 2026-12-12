/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DeliveryTracker } from '@registry/react/delivery-tracker'
import { useLog } from '../../components/react/log'
import { courierRoute, deliveryStops, deliveryOrder } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DeliveryTracker heading={'Your order is on its way'} subheading={'Press play to follow the courier.'} route={courierRoute} stops={deliveryStops} order={deliveryOrder} onDelivered={(e) => log(`Delivered ${e.id}`)} />
  )
}
