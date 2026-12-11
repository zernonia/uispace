// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { GridLayout } from '@registry/solid/grid-layout'
import { gridTiles } from '../items'

export function Example() {
  return (
    <div class="demo-scene scene-canvas">
      <GridLayout items={gridTiles} cols={6} rowHeight={76} />
    </div>
  )
}
