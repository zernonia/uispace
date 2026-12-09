<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ProductGrid from '@registry/svelte/product-grid.svelte'
  import { useLog } from '../../components/svelte/log'
  import { shopItems } from '../items'

  const log = useLog()

</script>

<ProductGrid heading={'New this season'} subheading={'Made for long days outside.'} items={shopItems} onadd={(e) => log(`Added ${e.id}`)} />
