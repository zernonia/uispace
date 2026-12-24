/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { NotificationBell } from '@registry/react/notification-bell'
import { useLog } from '../../components/react/log'
import { notices, pushNotice } from '../items'

export function Example() {
  const log = useLog()
  const [items, setItems] = useState(notices)
  return (
    <div className="demo-scene scene-bar scene-bell">
      <b className="scene-brand"><i></i>Northwind</b><nav className="scene-nav"><span>Trips</span><span>Inbox</span><span>Saved</span></nav>
      <div data-slot="stack">
        <NotificationBell items={items} onOpen={(e) => log(`Opened ${e.id}`)} />
        <div data-slot="controls"><button type="button" onClick={() => setItems(pushNotice(items))}>Something new</button></div>
      </div>
    </div>
  )
}
