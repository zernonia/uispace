<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Sidebar from '@registry/svelte/sidebar.svelte'
  import { useLog } from '../../components/svelte/log'
  import { appGroups, appSpaces, appUser } from '../items'

  const log = useLog()
  let page = $state('Inbox')
</script>

<div class="demo-scene scene-app scene-app-phone" data-slot="sidebar-layout">
  <Sidebar groups={appGroups} value={page} workspaces={appSpaces} user={appUser} search={'Search'} collapseBelow={560} phone={'drawer'} collapse={'hidden'} onvaluechange={(e) => { page = e.value; log(`Opened ${e.value}`) }} onworkspacechange={(e) => log(`Moved to ${e.value}`)} onaction={(e) => log(`Chose ${e.value}`)} />
  <div data-slot="sidebar-main" class="app-main"><header class="app-top"><button data-slot="sidebar-open" type="button"></button><b>{page}</b></header>
  <div class="app-cards">
  <div><img src="https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75" alt="" width="360" height="240" /><b>Harbour site</b><span>Photos in, copy due Thursday</span></div>
  <div><img src="https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75" alt="" width="360" height="240" /><b>Lisbon guide</b><span>12 of 18 stops written</span></div>
  <div><img src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75" alt="" width="360" height="240" /><b>Kyoto tours</b><span>Waiting for the guide</span></div>
  <div><img src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75" alt="" width="360" height="240" /><b>Surf school</b><span>Bookings open Monday</span></div>
  </div></div>
</div>
