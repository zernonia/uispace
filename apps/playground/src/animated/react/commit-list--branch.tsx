/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CommitList } from '@registry/react/commit-list'
import { useLog } from '../../components/react/log'
import { commits } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CommitList commits={commits} branch={'feat/sheet-fling'} onCopy={(e) => log(`Copied ${e.sha.slice(0, 7)}`)} />
  )
}
