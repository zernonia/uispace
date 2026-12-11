<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DevReview from '@registry/svelte/dev-review.svelte'
  import { useLog } from '../../components/svelte/log'
  import { diffBefore, diffAfter, commits } from '../items'

  const log = useLog()

</script>

<DevReview heading={'Review: spring tuning'} subheading={'Three commits from Maya, waiting on you.'} original={diffBefore} changed={diffAfter} file={'core/src/physics.ts'} commits={commits} onreview={(e) => log(`Review: ${e.verdict}`)} />
