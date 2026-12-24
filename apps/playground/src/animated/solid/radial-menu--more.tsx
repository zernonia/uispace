// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { RadialMenu } from '@registry/solid/radial-menu'
import { useLog } from '../../components/solid/log'
import { actions, actionsMore } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-canvas scene-photo scene-photo-dusk">
      <p class="scene-hint">Press + for quick actions</p>
      <RadialMenu items={actionsMore} onSelect={(e) => log(`${e.item.label}`)} />
    </div>
  )
}
