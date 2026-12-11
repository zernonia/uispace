<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import BrowserTabs from '@registry/svelte/browser-tabs.svelte'
  import { useLog } from '../../components/svelte/log'
  import { browserTabs } from '../items'

  const log = useLog()

</script>

<BrowserTabs tabs={browserTabs.slice(0, 1)} onselect={(e) => log(`Switched to ${e.id}`)} />
