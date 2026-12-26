/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { DynamicIsland } from '@registry/react/dynamic-island'
import { useLog } from '../../components/react/log'
import { islandCall, islandTimer, islandSong } from '../items'

export function Example() {
  const log = useLog()
  const [now, setNow] = useState(islandSong)
  return (
    <div className="demo-scene scene-island">
      <div data-slot="stack">
        <DynamicIsland activity={now} onAction={(e) => { setNow(null); log(`${e.activity}: ${e.id}`) }} onExpandedChange={(e) => log(`${e.expanded ? "Opened" : "Folded"}`)} />
        <div data-slot="controls"><button type="button" onClick={() => setNow(islandCall)}>Call</button><button type="button" onClick={() => setNow(islandTimer)}>Timer</button><button type="button" onClick={() => setNow(islandSong)}>Song</button><button type="button" onClick={() => setNow(null)}>Clear</button></div>
      </div>
    </div>
  )
}
