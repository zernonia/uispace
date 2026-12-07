<script lang="ts">
  // Generated from registry/swipe-deck/swipe-deck.spec.mjs: edit the spec, then run `pnpm generate`.
  // A stack of cards you throw left or right; the stack behind follows your drag and undo flies a card back in.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSwipeDeck, type SwipeDeckItem, type SwipeDeckSwipe } from '@uiverse/core/swipe-deck'

  let { items, onswipe, onundo, card, empty }: {
    items: SwipeDeckItem[]
    onswipe?: (event: SwipeDeckSwipe) => void
    onundo?: (event: SwipeDeckSwipe) => void
    card?: Snippet<[SwipeDeckItem]>
    empty?: Snippet
  } = $props()

  const controller = createSwipeDeck({
    items: untrack(() => items),
    onSwipe: (event) => onswipe?.(event),
    onUndo: (event) => onundo?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let stack: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    controller.mount(stack)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="swipe-deck">
  <div data-slot="swipe-deck-stack" bind:this={stack}>
    {#each state.cards as item (item.id)}
      <article data-slot="swipe-deck-card" data-card data-id={item.id} style:--swipe-deck-card-color={item.color}>
        {#if card}
          {@render card(item)}
        {:else}
          <h3 data-slot="swipe-deck-card-title">{item.title}</h3>
          <p data-slot="swipe-deck-card-subtitle">{item.subtitle}</p>
        {/if}
      </article>
    {/each}
    {#if state.cards.length === 0}
      <p data-slot="swipe-deck-empty">
        {#if empty}
          {@render empty()}
        {:else}
          That’s every card.
        {/if}
      </p>
    {/if}
  </div>
  <div data-slot="swipe-deck-actions">
    <button type="button" data-slot="button" disabled={state.cards.length === 0} onclick={() => controller.fling(-1)}>Nope</button>
    <button type="button" data-slot="button" data-variant="ghost" disabled={!state.canUndo} onclick={() => controller.undo()}>Undo</button>
    <button type="button" data-slot="button" data-variant="solid" disabled={state.cards.length === 0} onclick={() => controller.fling(1)}>Like</button>
  </div>
</div>
