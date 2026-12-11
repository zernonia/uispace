/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CollabDoc } from '@registry/react/collab-doc'
import { useLog } from '../../components/react/log'
import { boardPeople, reactions, thread, docBody } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CollabDoc heading={'Write together'} subheading={'Click the title to rename it.'} title={'Launch plan: uiverse 1.0'} editors={boardPeople} reactions={reactions} comments={thread} body={docBody} onRename={(e) => log(`Renamed to ${e.title}`)} />
  )
}
