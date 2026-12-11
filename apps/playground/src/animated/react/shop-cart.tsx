/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ShopCart } from '@registry/react/shop-cart'
import { useLog } from '../../components/react/log'
import { shoeColors, cart } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ShopCart heading={'Shop'} subheading={'Pick a colour and size, add it, check out.'} name={'Trail Runner 2'} price={128} compareAt={160} colors={shoeColors} sizes={['7', '8', '9', '10', '11']} rating={4.7} reviews={312} badge={'New'} lines={cart.slice(1)} onAdd={(e) => log(`Added ${e.color}, size ${e.size}`)} onCheckout={(e) => log(`Checkout ${e.total}`)} />
  )
}
