<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RatingSummary from '@registry/svelte/rating-summary.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<RatingSummary counts={[3, 1, 0, 0, 1]} label={'5 reviews'} onfilter={(e) => log(e.stars ? `Showing ${e.stars}-star reviews` : 'Showing every review')} />
