<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Sidebar from '@registry/svelte/sidebar.svelte'
  import { useLog } from '../../components/svelte/log'
  import { appGroups, appSpaces, appUser } from '../items'

  const log = useLog()
  let page = $state('Inbox')
</script>

<Sidebar groups={appGroups} value={page} workspaces={appSpaces} onvaluechange={(e) => { page = e.value; log(`Opened ${e.value}`) }} onworkspacechange={(e) => log(`Moved to ${e.value}`)} onaction={(e) => log(`Chose ${e.value}`)} />
