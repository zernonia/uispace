/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroWaitlist } from '@registry/react/hero-waitlist'
import { useLog } from '../../components/react/log'
import { waitlistFaces } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroWaitlist heading={'Motion that ships to every framework'} subheading={'uispace adds new blocks and templates every month. Join the list for early access and launch pricing.'} badge={'Templates are coming in January'} count={2418} avatars={waitlistFaces} onJoin={(e) => log(`Joined as #${e.position}`)} />
  )
}
