/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroCalendar } from '@registry/react/hero-calendar'
import { useLog } from '../../components/react/log'
import { weekEvents, weekInvites } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroCalendar heading={'A calendar that protects your time'} subheading={'Mark the hours you need to think. Meetings go around them, and everyone hears why.'} button={'Get notified'} note={'One email, the minute it’s live.'} days={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']} events={weekEvents} invites={weekInvites} invite={'Send it a meeting'} hint={'Drag a meeting onto a focus block.'} moved={'{title} moved to {when}. {who} knows why.'} onSubscribe={(e) => log(`Subscribed ${e.email}`)} onMove={(e) => log(`Moved ${e.id}`)} />
  )
}
