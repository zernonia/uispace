<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Masonry from '@registry/svelte/masonry.svelte'
  import { tripWall, shuffled, wallOf, guestbook, bookOrder } from '../items'

  let pack = $state('level')
</script>

<div data-slot="stack">
  <Masonry items={guestbook} columnWidth={180} maxColumns={3} gap={12} label={'Guestbook'} pack={pack}>{#snippet item(item)}<blockquote class="wall-quote"><p>{item.text}</p><cite>{item.meta}</cite></blockquote>{/snippet}</Masonry>
  <div data-slot="controls"><button type="button" onclick={() => (pack = bookOrder(pack))}>Level or in order</button></div>
</div>
