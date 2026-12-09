<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ProductDetail from '@registry/svelte/product-detail.svelte'
  import { useLog } from '../../components/svelte/log'
  import { productShades, productInfo } from '../items'

  const log = useLog()

</script>

<ProductDetail name={'Trail Runner 2'} price={128} compareAt={160} description={'A light, springy trail shoe with a grippy sole and a knit upper that breathes on long climbs.'} colors={productShades} sizes={['7', '8', '9', '10', '11', '12']} details={productInfo} rating={4.7} reviews={312} onadd={(e) => log(`Added ${e.qty} × ${e.color} ${e.size}`)} />
