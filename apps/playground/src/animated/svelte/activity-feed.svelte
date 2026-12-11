<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ActivityFeed from '@registry/svelte/activity-feed.svelte'
  import { useLog } from '../../components/svelte/log'
  import { feedItems } from '../items'

  const log = useLog()

</script>

<ActivityFeed heading={'What’s happening'} subheading={'Across your workspace.'} items={feedItems} onmore={(e) => log(`Showing ${e.shown}`)} />
