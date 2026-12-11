/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { TileMap } from '@registry/react/tile-map'
import { useLog } from '../../components/react/log'
import { cafes } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-map scene-tiles">
      <TileMap markers={cafes} selected={'ritual'} zoom={12.4} onSelect={(e) => log(`Opened ${e.id}`)} />
    </div>
  )
}
