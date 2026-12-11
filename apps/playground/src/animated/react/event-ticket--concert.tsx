/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { EventTicket } from '@registry/react/event-ticket'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <EventTicket event={'Night Bloom · Live'} date={'Fri 4 Dec · 21:00'} venue={'Coliseu, Porto'} seat={'Floor · GA'} holder={'Kofi Mensah'} code={'NB-GA-2231'} hue={25} onTear={(e) => log(`Tore ${e.code}`)} />
  )
}
