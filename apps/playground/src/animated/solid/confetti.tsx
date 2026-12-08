// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Confetti } from '@registry/solid/confetti'

export function Example() {
  return (
    <div class="demo-scene scene-success">
      <span class="scene-check">✓</span><span class="scene-who"><b>Payment received</b><small>$99 · uiverse Pro, lifetime</small></span>
      <Confetti><button type="button" data-slot="button" data-variant="solid">Celebrate</button></Confetti>
    </div>
  )
}
