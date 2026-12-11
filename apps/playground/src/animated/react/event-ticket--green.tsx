/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { EventTicket } from '@registry/react/event-ticket'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <EventTicket event={'Motion Summit 2026'} date={'Sat 14 Nov · 18:30'} venue={'LX Factory, Lisbon'} seat={'Row F · 12'} holder={'Ada Lovelace'} code={'MS26-F12-8841'} hue={160} onTear={(e) => log(`Tore ${e.code}`)} />
  )
}
