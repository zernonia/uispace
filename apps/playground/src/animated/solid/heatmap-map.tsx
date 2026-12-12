// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeatmapMap } from '@registry/solid/heatmap-map'
import { useLog } from '../../components/solid/log'
import { quakes, magnitude } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-map scene-tiles">
      <HeatmapMap points={quakes} label={'Earthquakes'} format={magnitude} globe={true} onSelect={(e) => log(`Opened ${e.id}`)} />
    </div>
  )
}
