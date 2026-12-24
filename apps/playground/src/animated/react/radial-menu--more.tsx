/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { RadialMenu } from '@registry/react/radial-menu'
import { useLog } from '../../components/react/log'
import { actions, actionsMore } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-canvas scene-photo scene-photo-dusk">
      <p className="scene-hint">Press + for quick actions</p>
      <RadialMenu items={actionsMore} onSelect={(e) => log(`${e.item.label}`)} />
    </div>
  )
}
