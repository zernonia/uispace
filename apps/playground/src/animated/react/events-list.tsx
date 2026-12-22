/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { EventsList } from '@registry/react/events-list'
import { useLog } from '../../components/react/log'
import { upcomingEvents } from '../items'

export function Example() {
  const log = useLog()
  return (
    <EventsList heading={'Come and say hello'} subheading={'Workshops, office hours and meetups, online and in a city near you.'} events={upcomingEvents} onRsvp={(e) => log(`${e.going ? "Going to" : "Not going to"} ${e.id}`)} />
  )
}
