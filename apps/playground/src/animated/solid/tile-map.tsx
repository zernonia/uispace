// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { TileMap } from '@registry/solid/tile-map'
import { useLog } from '../../components/solid/log'
import { cafes } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-map scene-tiles">
      <TileMap markers={cafes} selected={'ritual'} zoom={12.4} onSelect={(e) => log(`Opened ${e.id}`)} />
    </div>
  )
}
