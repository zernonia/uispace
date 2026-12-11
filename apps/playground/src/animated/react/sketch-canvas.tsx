/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SketchCanvas } from '@registry/react/sketch-canvas'
import { sketchDoodle } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-canvas">
      <SketchCanvas strokes={sketchDoodle} />
    </div>
  )
}
