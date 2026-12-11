/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ProductCard } from '@registry/react/product-card'
import { useLog } from '../../components/react/log'
import { shoeColors } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ProductCard name={'Field cap'} price={24} compareAt={32} colors={shoeColors} rating={4.4} reviews={86} badge={'Sale'} onAdd={(e) => log(`Added ${e.color}, size ${e.size}`)} />
  )
}
