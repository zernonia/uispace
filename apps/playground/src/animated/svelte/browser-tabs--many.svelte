<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import BrowserTabs from '@registry/svelte/browser-tabs.svelte'
  import { useLog } from '../../components/svelte/log'
  import { browserTabs, browserTabsMany } from '../items'

  const log = useLog()

</script>

<BrowserTabs tabs={browserTabsMany} onselect={(e) => log(`Switched to ${e.id}`)} />
