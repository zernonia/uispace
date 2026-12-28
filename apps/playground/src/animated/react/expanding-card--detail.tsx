/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ExpandingCard } from '@registry/react/expanding-card'
import { useLog } from '../../components/react/log'
import { dayTrips, mapTrips } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ExpandingCard items={mapTrips} label={'Day trips'} onOpenChange={(e) => log(`${e.open ? "Opened" : "Closed"} ${e.item.title}`)} renderDetail={(item) => (<><p>{item.text}</p><p>Leaves from Halden at 7:40, back by six. Bring a jumper.</p><button type="button" data-slot="button" data-variant="solid">Save a seat</button></>)} />
  )
}
