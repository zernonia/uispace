/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ProductGrid } from '@registry/react/product-grid'
import { useLog } from '../../components/react/log'
import { shopItems } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ProductGrid heading={'New this season'} subheading={'Made for long days outside.'} items={shopItems} onAdd={(e) => log(`Added ${e.id}`)} />
  )
}
