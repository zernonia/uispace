/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { InboxSplit } from '@registry/react/inbox-split'
import { useLog } from '../../components/react/log'
import { mails } from '../items'

export function Example() {
  const log = useLog()
  return (
    <InboxSplit mails={mails} onArchive={(e) => log(`Archived ${e.id}`)} onReply={(e) => log(`Reply to ${e.id}`)} />
  )
}
