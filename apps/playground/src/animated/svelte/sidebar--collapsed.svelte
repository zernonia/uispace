<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Sidebar from '@registry/svelte/sidebar.svelte'
  import { useLog } from '../../components/svelte/log'
  import { sidebarGroups } from '../items'

  const log = useLog()

</script>

<Sidebar groups={sidebarGroups} value={'inbox'} collapsed={true} onvaluechange={(e) => log(`Opened ${e.value}`)} />
