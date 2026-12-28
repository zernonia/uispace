<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import VirtualList from '@registry/svelte/virtual-list.svelte'
  import { harbourLog, deckChat, oneMore } from '../items'

  let said = $state(deckChat)
</script>

<div data-slot="stack">
  <VirtualList items={said} label={'Deck radio'} follow={true} />
  <div data-slot="controls"><button type="button" onclick={() => (said = oneMore(said))}>New message</button></div>
</div>
