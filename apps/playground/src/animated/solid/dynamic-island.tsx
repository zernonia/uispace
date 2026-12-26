// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { DynamicIsland } from '@registry/solid/dynamic-island'
import { useLog } from '../../components/solid/log'
import { islandCall, islandTimer, islandSong } from '../items'

export function Example() {
  const log = useLog()
  const [now, setNow] = createSignal(islandSong)
  return (
    <div class="demo-scene scene-island">
      <div data-slot="stack">
        <DynamicIsland activity={now()} onAction={(e) => { setNow(null); log(`${e.activity}: ${e.id}`) }} onExpandedChange={(e) => log(`${e.expanded ? "Opened" : "Folded"}`)} />
        <div data-slot="controls"><button type="button" onClick={() => setNow(islandCall)}>Call</button><button type="button" onClick={() => setNow(islandTimer)}>Timer</button><button type="button" onClick={() => setNow(islandSong)}>Song</button><button type="button" onClick={() => setNow(null)}>Clear</button></div>
      </div>
    </div>
  )
}
