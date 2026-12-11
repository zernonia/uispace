/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { TransformBox } from '@registry/react/transform-box'
import { boardItems } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-canvas">
      <TransformBox items={boardItems} />
    </div>
  )
}
