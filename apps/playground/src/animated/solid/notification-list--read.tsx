// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { NotificationList } from '@registry/solid/notification-list'
import { useLog } from '../../components/solid/log'
import { notices, noticesRead } from '../items'

export function Example() {
  const log = useLog()
  return (
    <NotificationList items={noticesRead} onOpen={(e) => log(`Opened ${e.id}`)} onDismiss={(e) => log(`Dismissed ${e.id}`)} />
  )
}
