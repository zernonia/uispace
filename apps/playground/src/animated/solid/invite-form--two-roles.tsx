// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { InviteForm } from '@registry/solid/invite-form'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <InviteForm domain={'tally.studio'} roles={['member', 'viewer']} onInvite={(e) => log(`Invited ${e.emails.length} as ${e.role}`)} />
  )
}
