// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SketchCanvas } from '@registry/solid/sketch-canvas'
import { sketchDoodle } from '../items'

export function Example() {
  return (
    <div class="demo-scene scene-canvas">
      <SketchCanvas strokes={sketchDoodle} />
    </div>
  )
}
