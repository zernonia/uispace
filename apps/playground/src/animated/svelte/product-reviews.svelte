<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ProductReviews from '@registry/svelte/product-reviews.svelte'
  import { useLog } from '../../components/svelte/log'
  import { reviewItems } from '../items'

  const log = useLog()

</script>

<ProductReviews heading={'What people say'} subheading={'Tap a row of stars to read just those.'} reviews={reviewItems} onfilter={(e) => log(e.stars ? `${e.stars} stars` : 'All reviews')} />
