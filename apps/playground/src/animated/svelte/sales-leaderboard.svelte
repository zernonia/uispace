<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SalesLeaderboard from '@registry/svelte/sales-leaderboard.svelte'
  import { useLog } from '../../components/svelte/log'
  import { salesReps, salesPeriods } from '../items'

  const log = useLog()

</script>

<SalesLeaderboard heading={'Leaderboard'} subheading={'Who closed the most.'} reps={salesReps} periods={salesPeriods} onperiodchange={(e) => log(`Period ${e.id}`)} />
