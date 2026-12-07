<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ExpandingSearch from '@registry/svelte/expanding-search.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<ExpandingSearch onquery={(e) => log(`Searching for “${e.query}”`)} />
