/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Magnetic } from '@registry/react/magnetic'

export function Example() {
  return (
    <div className="demo-scene scene-canvas scene-photo">
      <p className="scene-hint">Move the pointer close: the button leans toward it</p>
      <Magnetic strength={0.15}><button type="button" data-slot="button" data-variant="solid">Hover near me</button></Magnetic>
    </div>
  )
}
