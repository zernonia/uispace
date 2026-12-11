<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RatingSummary from '@registry/svelte/rating-summary.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<RatingSummary counts={[120, 140, 90, 60, 80]} onfilter={(e) => log(e.stars ? `Showing ${e.stars}-star reviews` : 'Showing every review')} />
