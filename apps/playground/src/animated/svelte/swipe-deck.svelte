<script lang="ts">
  import SwipeDeck from '@registry/svelte/swipe-deck.svelte'
  import { useLog } from '../../components/svelte/log'
  import { trips, describe } from '../items'

  const log = useLog()
</script>

<SwipeDeck items={trips} onswipe={(e) => log(describe(e))} onundo={(e) => log(`Brought back ${e.item.title}`)}>
  {#snippet empty()}All caught up. Undo brings one back.{/snippet}
</SwipeDeck>
