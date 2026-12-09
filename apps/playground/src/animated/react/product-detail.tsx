/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ProductDetail } from '@registry/react/product-detail'
import { useLog } from '../../components/react/log'
import { productShades, productInfo } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ProductDetail name={'Trail Runner 2'} price={128} compareAt={160} description={'A light, springy trail shoe with a grippy sole and a knit upper that breathes on long climbs.'} colors={productShades} sizes={['7', '8', '9', '10', '11', '12']} details={productInfo} rating={4.7} reviews={312} onAdd={(e) => log(`Added ${e.qty} × ${e.color} ${e.size}`)} />
  )
}
