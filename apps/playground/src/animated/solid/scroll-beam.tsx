// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ScrollBeam } from '@registry/solid/scroll-beam'
import { useLog } from '../../components/solid/log'
import { beamStops } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-scroll" role="region" aria-label="Scroll here" tabindex="0">
      <ScrollBeam stops={beamStops} label={'From grape to glass'} onReach={(e) => log(`Reached stop ${e.index + 1}`)} />
    </div>
  )
}
