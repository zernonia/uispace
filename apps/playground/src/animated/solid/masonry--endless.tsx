// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Masonry } from '@registry/solid/masonry'
import { useLog } from '../../components/solid/log'
import { tripWall, shuffled, wallOf, wallStart, wallMore } from '../items'

export function Example() {
  const log = useLog()
  const [seen, setSeen] = createSignal(wallStart)
  return (
    <div class="demo-scene scene-scroll scene-wall" role="region" aria-label="Scroll here" tabindex="0">
      <Masonry items={seen()} columnWidth={140} gap={10} label={'Photographs'} onEndReached={(e) => { setSeen(wallMore(seen())); log(`${e.count} photos, and more coming`) }} />
    </div>
  )
}
