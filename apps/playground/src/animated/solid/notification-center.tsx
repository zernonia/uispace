// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { NotificationCenter } from '@registry/solid/notification-center'
import { useLog } from '../../components/solid/log'
import { notices, settings } from '../items'

export function Example() {
  const log = useLog()
  return (
    <NotificationCenter heading={'Inbox'} subheading={'What happened while you were away.'} items={notices} groups={settings} onOpen={(e) => log(`Opened ${e.id}`)} />
  )
}
