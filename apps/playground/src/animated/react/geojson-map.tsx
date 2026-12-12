/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { GeojsonMap } from '@registry/react/geojson-map'
import { useLog } from '../../components/react/log'
import { deliveryZones, zoneKinds } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-map scene-tiles">
      <GeojsonMap data={deliveryZones} kinds={zoneKinds} onSelect={(e) => log(`Opened ${e.id}`)} />
    </div>
  )
}
