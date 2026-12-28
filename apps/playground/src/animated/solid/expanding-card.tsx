// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ExpandingCard } from '@registry/solid/expanding-card'
import { useLog } from '../../components/solid/log'
import { dayTrips } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ExpandingCard items={dayTrips} label={'Day trips'} onOpenChange={(e) => log(`${e.open ? "Opened" : "Closed"} ${e.item.title}`)} />
  )
}
