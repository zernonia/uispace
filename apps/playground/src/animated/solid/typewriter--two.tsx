// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Typewriter } from '@registry/solid/typewriter'
import { phrases } from '../items'

export function Example() {
  return (
    <div class="demo-scene scene-hero">
      <small class="scene-eyebrow">Write it once</small>
      <Typewriter words={['Design it.', 'Ship it.']} />
    </div>
  )
}
