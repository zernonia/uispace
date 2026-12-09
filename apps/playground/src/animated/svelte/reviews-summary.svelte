<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ReviewsSummary from '@registry/svelte/reviews-summary.svelte'
  import { useLog } from '../../components/svelte/log'
  import { productReviews } from '../items'

  const log = useLog()

</script>

<ReviewsSummary reviews={productReviews} onhelpful={(e) => log(`Helpful: ${e.id}`)} />
