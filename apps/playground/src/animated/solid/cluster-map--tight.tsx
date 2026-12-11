// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ClusterMap } from '@registry/solid/cluster-map'
import { useLog } from '../../components/solid/log'
import { quakes, magnitude } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-map scene-tiles">
      <ClusterMap points={quakes} label={'Earthquakes'} format={magnitude} radius={30} onSelect={(e) => log(`Opened ${e.id}`)} />
    </div>
  )
}
