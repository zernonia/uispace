/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DealsPipeline } from '@registry/react/deals-pipeline'
import { useLog } from '../../components/react/log'
import { deals } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DealsPipeline heading={'Pipeline'} subheading={'Every open and won deal this quarter.'} deals={deals} onFilter={(e) => log(`Owner: ${e.owner}`)} />
  )
}
