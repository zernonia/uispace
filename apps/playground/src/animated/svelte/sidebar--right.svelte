<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Sidebar from '@registry/svelte/sidebar.svelte'
  import { useLog } from '../../components/svelte/log'
  import { appGroups, appSpaces, appUser, outlineGroups } from '../items'

  const log = useLog()
  let page = $state('Getting there')
</script>

<div class="demo-scene scene-app" data-slot="sidebar-layout">
  <Sidebar groups={outlineGroups} value={page} resizable={true} collapseBelow={480} phone={'drawer'} side={'right'} brand={'Outline'} collapse={'hidden'} width={210} onvaluechange={(e) => { page = e.value; log(`Opened ${e.value}`) }} onworkspacechange={(e) => log(`Moved to ${e.value}`)} onaction={(e) => log(`Chose ${e.value}`)} />
  <div data-slot="sidebar-main" class="app-main"><header class="app-top"><b>{page}</b><button data-slot="sidebar-open" type="button" data-for="right"></button></header>
  <div class="app-text"><img src="https://images.unsplash.com/photo-1508592931388-95bc7b61033d?auto=format&amp;fit=crop&amp;w=720&amp;h=260&amp;q=75" alt="" width="720" height="260" /><p>The road ends at the water, and the ferry leaves on the hour until six. Bring a coat even in July: the wind comes straight down the fjord.</p><p>Of the three walks, take the middle one first. It is the shortest, and the only one with a café at the top.</p></div></div>
</div>
