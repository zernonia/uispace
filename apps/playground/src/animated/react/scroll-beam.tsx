/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ScrollBeam } from '@registry/react/scroll-beam'
import { useLog } from '../../components/react/log'
import { beamStops } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-scroll" role="region" aria-label="Scroll here" tabIndex={0}>
      <ScrollBeam stops={beamStops} label={'From grape to glass'} onReach={(e) => log(`Reached stop ${e.index + 1}`)} />
    </div>
  )
}
