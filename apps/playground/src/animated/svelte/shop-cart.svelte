<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ShopCart from '@registry/svelte/shop-cart.svelte'
  import { useLog } from '../../components/svelte/log'
  import { shoeColors, cart } from '../items'

  const log = useLog()

</script>

<ShopCart heading={'Shop'} subheading={'Pick a colour and size, add it, check out.'} name={'Trail Runner 2'} price={128} compareAt={160} colors={shoeColors} sizes={['7', '8', '9', '10', '11']} rating={4.7} reviews={312} badge={'New'} lines={cart.slice(1)} onadd={(e) => log(`Added ${e.color}, size ${e.size}`)} oncheckout={(e) => log(`Checkout ${e.total}`)} />
