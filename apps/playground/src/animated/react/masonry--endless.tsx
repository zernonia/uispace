/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Masonry } from '@registry/react/masonry'
import { useLog } from '../../components/react/log'
import { tripWall, shuffled, wallOf, wallStart, wallMore } from '../items'

export function Example() {
  const log = useLog()
  const [seen, setSeen] = useState(wallStart)
  return (
    <div className="demo-scene scene-scroll scene-wall" role="region" aria-label="Scroll here" tabIndex={0}>
      <Masonry items={seen} columnWidth={140} gap={10} label={'Photographs'} onEndReached={(e) => { setSeen(wallMore(seen)); log(`${e.count} photos, and more coming`) }} />
    </div>
  )
}
