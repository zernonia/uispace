// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { NotificationBell } from '@registry/solid/notification-bell'
import { useLog } from '../../components/solid/log'
import { notices, pushNotice } from '../items'

export function Example() {
  const log = useLog()
  const [items, setItems] = createSignal(notices)
  return (
    <div class="demo-scene scene-bar scene-bell">
      <b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Trips</span><span>Inbox</span><span>Saved</span></nav>
      <div data-slot="stack">
        <NotificationBell items={items()} onOpen={(e) => log(`Opened ${e.id}`)} />
        <div data-slot="controls"><button type="button" onClick={() => setItems(pushNotice(items()))}>Something new</button></div>
      </div>
    </div>
  )
}
