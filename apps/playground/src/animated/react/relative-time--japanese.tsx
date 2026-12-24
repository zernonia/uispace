/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { RelativeTime } from '@registry/react/relative-time'
import { hoursAgo } from '../items'

export function Example() {
  const [date, setDate] = useState(Date.now() - 4000)
  return (
    <div className="demo-scene scene-comment">
      <span className="scene-avatar" data-who="ava"></span><b>Ava Lim</b>
      <div data-slot="stack">
        <RelativeTime date={date} locale={'ja'} />
        <div data-slot="controls"><button type="button" onClick={() => setDate(Date.now())}>Now</button><button type="button" onClick={() => setDate(hoursAgo(3))}>3 h ago</button><button type="button" onClick={() => setDate(hoursAgo(170))}>Last week</button></div>
      </div>
      <p className="scene-text">Looks great on mobile too. Shipping it after lunch.</p>
    </div>
  )
}
