/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Typewriter } from '@registry/react/typewriter'
import { phrases } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-hero">
      <small className="scene-eyebrow">Write it once</small>
      <Typewriter words={['Design it.', 'Ship it.']} />
    </div>
  )
}
