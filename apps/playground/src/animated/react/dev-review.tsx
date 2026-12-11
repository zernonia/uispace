/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DevReview } from '@registry/react/dev-review'
import { useLog } from '../../components/react/log'
import { diffBefore, diffAfter, commits } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DevReview heading={'Review: spring tuning'} subheading={'Three commits from Maya, waiting on you.'} original={diffBefore} changed={diffAfter} file={'core/src/physics.ts'} commits={commits} onReview={(e) => log(`Review: ${e.verdict}`)} />
  )
}
