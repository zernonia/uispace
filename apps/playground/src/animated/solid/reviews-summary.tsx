// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ReviewsSummary } from '@registry/solid/reviews-summary'
import { useLog } from '../../components/solid/log'
import { productReviews } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ReviewsSummary reviews={productReviews} onHelpful={(e) => log(`Helpful: ${e.id}`)} />
  )
}
