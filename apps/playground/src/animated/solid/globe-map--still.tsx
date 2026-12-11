// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { GlobeMap } from '@registry/solid/globe-map'
import { useLog } from '../../components/solid/log'
import { worldAtlas, offices, officeLinks, wholeNumber } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-map scene-globe-map">
      <GlobeMap geo={worldAtlas} markers={offices} arcs={officeLinks} format={wholeNumber} still={true} onSelect={(e) => log(`Facing ${e.id}`)} />
    </div>
  )
}
