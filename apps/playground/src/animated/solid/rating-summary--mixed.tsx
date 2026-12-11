// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { RatingSummary } from '@registry/solid/rating-summary'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <RatingSummary counts={[120, 140, 90, 60, 80]} onFilter={(e) => log(e.stars ? `Showing ${e.stars}-star reviews` : 'Showing every review')} />
  )
}
