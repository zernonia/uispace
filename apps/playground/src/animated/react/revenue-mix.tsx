/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { RevenueMix } from '@registry/react/revenue-mix'
import { useLog } from '../../components/react/log'
import { mixViews } from '../items'

export function Example() {
  const log = useLog()
  return (
    <RevenueMix heading={'Where the money comes from'} subheading={'Switch between products and regions.'} views={mixViews} onViewChange={(e) => log(`View: ${e.view}`)} />
  )
}
