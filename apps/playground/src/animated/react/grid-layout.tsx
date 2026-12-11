/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { GridLayout } from '@registry/react/grid-layout'
import { gridTiles } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-canvas">
      <GridLayout items={gridTiles} cols={6} rowHeight={76} />
    </div>
  )
}
