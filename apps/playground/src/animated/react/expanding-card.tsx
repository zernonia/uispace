/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ExpandingCard } from '@registry/react/expanding-card'
import { useLog } from '../../components/react/log'
import { dayTrips } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ExpandingCard items={dayTrips} label={'Day trips'} onOpenChange={(e) => log(`${e.open ? "Opened" : "Closed"} ${e.item.title}`)} />
  )
}
