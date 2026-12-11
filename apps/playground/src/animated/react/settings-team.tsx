/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SettingsTeam } from '@registry/react/settings-team'
import { useLog } from '../../components/react/log'
import { members } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SettingsTeam heading={'Team'} subheading={'Invite people and choose what they can do.'} members={members} seats={6} domain={'tally.studio'} onInvite={(e) => log(`Invited ${e.emails.length}`)} onRemove={(e) => log(`Removed ${e.id}`)} />
  )
}
