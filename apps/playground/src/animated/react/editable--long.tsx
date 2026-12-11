/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Editable } from '@registry/react/editable'
import { useLog } from '../../components/react/log'
import { editableLong } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-field">
      <small className="scene-eyebrow">Project name</small>
      <Editable value={editableLong} onValueChange={(e) => log(`Renamed to “${e.value}”`)} />
      <p className="scene-hint">Click to rename · Enter saves · Esc cancels</p>
    </div>
  )
}
