<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RelativeTime from '@registry/svelte/relative-time.svelte'
  import { hoursAgo } from '../items'

  let date = $state(Date.now() - 4000)
</script>

<div data-slot="stack">
  <RelativeTime date={date} locale={'fr'} />
  <div data-slot="controls"><button type="button" onclick={() => (date = Date.now())}>Now</button><button type="button" onclick={() => (date = hoursAgo(3))}>3 h ago</button><button type="button" onclick={() => (date = hoursAgo(170))}>Last week</button></div>
</div>
