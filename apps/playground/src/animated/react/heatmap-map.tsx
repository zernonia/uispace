/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeatmapMap } from '@registry/react/heatmap-map'
import { useLog } from '../../components/react/log'
import { quakes, magnitude } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-map scene-tiles">
      <HeatmapMap points={quakes} label={'Earthquakes'} format={magnitude} globe={true} onSelect={(e) => log(`Opened ${e.id}`)} />
    </div>
  )
}
