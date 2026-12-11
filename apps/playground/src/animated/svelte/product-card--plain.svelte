<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ProductCard from '@registry/svelte/product-card.svelte'
  import { useLog } from '../../components/svelte/log'
  import { shoeColors } from '../items'

  const log = useLog()

</script>

<ProductCard name={'Trail Runner 2'} price={128} colors={shoeColors} rating={4.7} reviews={312} onadd={(e) => log(`Added ${e.color}, size ${e.size}`)} />
