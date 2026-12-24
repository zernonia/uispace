<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import NotificationBell from '@registry/svelte/notification-bell.svelte'
  import { useLog } from '../../components/svelte/log'
  import { notices, pushNotice } from '../items'

  const log = useLog()
  let items = $state(notices)
</script>

<div class="demo-scene scene-bar scene-bell">
  <b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Trips</span><span>Inbox</span><span>Saved</span></nav>
  <div data-slot="stack">
    <NotificationBell items={items} onopen={(e) => log(`Opened ${e.id}`)} />
    <div data-slot="controls"><button type="button" onclick={() => (items = pushNotice(items))}>Something new</button></div>
  </div>
</div>
