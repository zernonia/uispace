/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Masonry } from '@registry/react/masonry'
import { tripWall, shuffled, wallOf } from '../items'

export function Example() {
  const [wall, setWall] = useState(tripWall)
  return (
    <div data-slot="stack">
      <Masonry items={wall} columnWidth={150} maxColumns={4} gap={14} label={'Ten days, saved'} />
      <div data-slot="controls"><button type="button" onClick={() => setWall(shuffled(wall))}>Shuffle</button><button type="button" onClick={() => setWall(wallOf('photos'))}>Photos</button><button type="button" onClick={() => setWall(wallOf('notes'))}>Notes</button><button type="button" onClick={() => setWall(tripWall)}>Everything</button></div>
    </div>
  )
}
