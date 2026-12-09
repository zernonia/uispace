// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { NotificationBell } from '@registry/solid/notification-bell'
import { useLog } from '../../components/solid/log'
import { notices, pushNotice } from '../items'

export function Example() {
  const log = useLog()
  const [items, setItems] = createSignal(notices)
  return (
    <div data-slot="stack">
      <NotificationBell items={items()} onOpen={(e) => log(`Opened ${e.id}`)} />
      <div data-slot="controls"><button type="button" onClick={() => setItems(pushNotice(items()))}>Something new</button></div>
    </div>
  )
}
