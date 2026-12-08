/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AvatarStack } from '@registry/react/avatar-stack'
import { people } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-meeting">
      <span className="scene-who"><b>Design review</b><small>Today, 14:00 · Room 3</small></span>
      <AvatarStack items={people} max={3} />
      <p className="scene-hint">6 going · 2 maybe</p>
    </div>
  )
}
