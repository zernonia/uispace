// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { RelativeTime } from '@registry/solid/relative-time'
import { hoursAgo } from '../items'

export function Example() {
  const [date, setDate] = createSignal(Date.now() - 4000)
  return (
    <div class="demo-scene scene-comment">
      <span class="scene-avatar" data-who="ava"></span><b>Ava Lim</b>
      <div data-slot="stack">
        <RelativeTime date={date()} locale={'fr'} />
        <div data-slot="controls"><button type="button" onClick={() => setDate(Date.now())}>Now</button><button type="button" onClick={() => setDate(hoursAgo(3))}>3 h ago</button><button type="button" onClick={() => setDate(hoursAgo(170))}>Last week</button></div>
      </div>
      <p class="scene-text">Looks great on mobile too. Shipping it after lunch.</p>
    </div>
  )
}
