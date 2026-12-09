<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ProductCard from '@registry/svelte/product-card.svelte'
  import { useLog } from '../../components/svelte/log'
  import { shoeColors } from '../items'

  const log = useLog()

</script>

<ProductCard name={'Trail Runner 2'} price={128} compareAt={160} colors={shoeColors} sizes={['7', '8', '9', '10', '11']} rating={4.7} reviews={312} badge={'New'} onadd={(e) => log(`Added ${e.color}, size ${e.size}`)} />
