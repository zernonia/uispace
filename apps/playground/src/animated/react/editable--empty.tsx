/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Editable } from '@registry/react/editable'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-field">
      <img className="scene-wide" alt="" src="https://images.unsplash.com/photo-1600759487717-62bbb608106e?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75" /><small className="scene-eyebrow">Album name</small>
      <Editable value={''} placeholder={'Name this album'} onValueChange={(e) => log(`Renamed to “${e.value}”`)} />
      <p className="scene-hint">Click to rename · Enter saves · Esc cancels</p>
    </div>
  )
}
