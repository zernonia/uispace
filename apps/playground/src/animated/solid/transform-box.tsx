// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { TransformBox } from '@registry/solid/transform-box'
import { boardItems } from '../items'

export function Example() {
  return (
    <div class="demo-scene scene-canvas">
      <TransformBox items={boardItems} />
    </div>
  )
}
