/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Confetti } from '@registry/react/confetti'

export function Example() {
  return (
    <div className="demo-scene scene-success">
      <span className="scene-check">✓</span><span className="scene-who"><b>Payment received</b><small>$99 · uiverse Pro, lifetime</small></span>
      <Confetti colors={['#f43f5e', '#f59e0b', '#22c55e']}><button type="button" data-slot="button" data-variant="solid">Celebrate</button></Confetti>
    </div>
  )
}
