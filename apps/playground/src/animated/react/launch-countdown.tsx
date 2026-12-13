/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { LaunchCountdown } from '@registry/react/launch-countdown'
import { useLog } from '../../components/react/log'
import { boardPeople } from '../items'

export function Example() {
  const log = useLog()
  return (
    <LaunchCountdown heading={'uispace 1.0 lands soon'} subheading={'Be first to know.'} days={3} people={boardPeople} count={1280} onJoin={(e) => log(`Joined: ${e.email}`)} />
  )
}
