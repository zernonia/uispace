/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ProductReviews } from '@registry/react/product-reviews'
import { useLog } from '../../components/react/log'
import { reviewItems } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ProductReviews heading={'What people say'} subheading={'Tap a row of stars to read just those.'} reviews={reviewItems} onFilter={(e) => log(e.stars ? `${e.stars} stars` : 'All reviews')} />
  )
}
