// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Editable } from '@registry/solid/editable'
import { useLog } from '../../components/solid/log'
import { editableLong } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">Project name</small>
      <Editable value={editableLong} onValueChange={(e) => log(`Renamed to “${e.value}”`)} />
      <p class="scene-hint">Click to rename · Enter saves · Esc cancels</p>
    </div>
  )
}
