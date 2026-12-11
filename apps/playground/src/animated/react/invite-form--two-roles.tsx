/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { InviteForm } from '@registry/react/invite-form'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <InviteForm domain={'tally.studio'} roles={['member', 'viewer']} onInvite={(e) => log(`Invited ${e.emails.length} as ${e.role}`)} />
  )
}
