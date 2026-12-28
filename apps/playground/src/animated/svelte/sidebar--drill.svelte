<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Sidebar from '@registry/svelte/sidebar.svelte'
  import { useLog } from '../../components/svelte/log'
  import { appGroups, appSpaces, appUser, deepGroups } from '../items'

  const log = useLog()
  let page = $state('Plan and billing')
</script>

<div class="demo-scene scene-app" data-slot="sidebar-layout">
  <Sidebar groups={deepGroups} value={page} collapseBelow={480} submenu={'drill'} brand={'Settings'} collapse={'none'} onvaluechange={(e) => { page = e.value; log(`Opened ${e.value}`) }} onworkspacechange={(e) => log(`Moved to ${e.value}`)} onaction={(e) => log(`Chose ${e.value}`)} />
  <div data-slot="sidebar-main" class="app-main"><header class="app-top"><b>{page}</b></header>
  <div class="app-rows">
  <p><b>Show my name</b><span>To everyone in the workspace</span><i data-on=""></i></p>
  <p><b>Weekly summary</b><span>Every Monday, at nine</span><i data-on=""></i></p>
  <p><b>Quiet hours</b><span>From 22:00 to 07:00</span><i></i></p>
  </div></div>
</div>
