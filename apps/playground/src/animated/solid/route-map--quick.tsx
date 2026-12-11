// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { RouteMap } from '@registry/solid/route-map'
import { useLog } from '../../components/solid/log'
import { deliveryRoutes, deliveryStops } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-map scene-tiles">
      <RouteMap routes={deliveryRoutes} stops={deliveryStops} playback={5} onSelect={(e) => log(`Route ${e.id}`)} onArrive={(e) => log('Arrived')} />
    </div>
  )
}
