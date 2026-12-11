// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { MemberList } from '@registry/solid/member-list'
import { useLog } from '../../components/solid/log'
import { members } from '../items'

export function Example() {
  const log = useLog()
  return (
    <MemberList members={members.slice(0, 2)} onRoleChange={(e) => log(`${e.id} is now ${e.role}`)} onRemove={(e) => log(`Removed ${e.id}`)} />
  )
}
