<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DealsPipeline from '@registry/svelte/deals-pipeline.svelte'
  import { useLog } from '../../components/svelte/log'
  import { deals } from '../items'

  const log = useLog()

</script>

<DealsPipeline heading={'Pipeline'} subheading={'Every open and won deal this quarter.'} deals={deals} onfilter={(e) => log(`Owner: ${e.owner}`)} />
