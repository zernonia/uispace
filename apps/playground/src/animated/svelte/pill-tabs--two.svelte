<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PillTabs from '@registry/svelte/pill-tabs.svelte'
  import { useLog } from '../../components/svelte/log'
  import { tabs } from '../items'

  const log = useLog()

</script>

<PillTabs items={tabs.slice(0, 2)} onchange={(e) => log(`Showing ${e.item.label}`)} />
