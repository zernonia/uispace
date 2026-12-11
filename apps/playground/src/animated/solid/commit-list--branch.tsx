// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CommitList } from '@registry/solid/commit-list'
import { useLog } from '../../components/solid/log'
import { commits } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CommitList commits={commits} branch={'feat/sheet-fling'} onCopy={(e) => log(`Copied ${e.sha.slice(0, 7)}`)} />
  )
}
