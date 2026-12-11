<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ProductCard from '@registry/svelte/product-card.svelte'
  import { useLog } from '../../components/svelte/log'
  import { shoeColors } from '../items'

  const log = useLog()

</script>

<ProductCard name={'Field cap'} price={24} compareAt={32} colors={shoeColors} rating={4.4} reviews={86} badge={'Sale'} onadd={(e) => log(`Added ${e.color}, size ${e.size}`)} />
