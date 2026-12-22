/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroBooking } from '@registry/react/hero-booking'
import { useLog } from '../../components/react/log'
import { surfPhoto, surfChoices, surfDays } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroBooking heading={'Stand up on your first morning'} subheading={'Two hours with a coach who pushes you into the right wave. Board and wetsuit included.'} image={surfPhoto} alt={'Three surfers riding the same small green wave'} ink={'dark'} note={'4.9 from 1,280 first-timers'} choices={surfChoices} choicesLabel={'Who’s surfing?'} days={surfDays} daysLabel={'Which morning?'} currency={'EUR'} done={'{what}, {when}. We’re holding your board.'} onBook={(e) => log(`Booked ${e.choice} on ${e.day}`)} />
  )
}
