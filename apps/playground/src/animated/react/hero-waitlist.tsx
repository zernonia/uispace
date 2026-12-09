/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroWaitlist } from '@registry/react/hero-waitlist'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <HeroWaitlist heading={'Motion that ships to every framework'} subheading={'uiverse Pro adds WebGL scenes and new blocks every month. Join the list for early access and launch pricing.'} badge={'Pro is coming in January'} count={2418} avatars={['MC', 'JW', 'PN', 'KM', 'AL']} onJoin={(e) => log(`Joined as #${e.position}`)} />
  )
}
