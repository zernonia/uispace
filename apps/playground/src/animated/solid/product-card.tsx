// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ProductCard } from '@registry/solid/product-card'
import { useLog } from '../../components/solid/log'
import { shoeColors } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ProductCard name={'Trail Runner 2'} price={128} compareAt={160} colors={shoeColors} sizes={['7', '8', '9', '10', '11']} rating={4.7} reviews={312} badge={'New'} onAdd={(e) => log(`Added ${e.color}, size ${e.size}`)} />
  )
}
