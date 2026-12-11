// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { DotMap } from '@registry/solid/dot-map'
import { worldLand, liveVisitors, visit, wholeNumber } from '../items'

export function Example() {
  const [points, setPoints] = createSignal(liveVisitors)
  return (
    <div class="demo-scene scene-map scene-map-wide">
      <div data-slot="stack">
        <DotMap geo={worldLand} points={points()} label={'Visitors right now'} format={wholeNumber} spacing={6} top={3} />
        <div data-slot="controls"><button type="button" onClick={() => setPoints(visit(points()))}>New visitor</button></div>
      </div>
    </div>
  )
}
