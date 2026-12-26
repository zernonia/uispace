<script lang="ts">
  // Generated from registry/swipe-deck/swipe-deck.spec.mjs: edit the spec, then run `pnpm generate`.
  // A stack of cards you throw left or right; the stack behind follows your drag and undo flies a card back in.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSwipeDeck, type SwipeDeckItem, type SwipeDeckSwipe } from '@uispace/core/swipe-deck'

  let { items, onswipe, onundo, card, empty, class: className }: {
    items: SwipeDeckItem[]
    onswipe?: (event: SwipeDeckSwipe) => void
    onundo?: (event: SwipeDeckSwipe) => void
    card?: Snippet<[SwipeDeckItem]>
    empty?: Snippet
    class?: string
  } = $props()

  const controller = createSwipeDeck({
    items: untrack(() => items),
    onSwipe: (event) => onswipe?.(event),
    onUndo: (event) => onundo?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let stack: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(stack, Symbol.for('uispace'), { name: 'swipe-deck', controller: controller, agent: {'actions':{'fling':'Swipe the top card away: pass 1 for right, -1 for left.','undo':'Bring the last card back.'}} })
    controller.mount(stack)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="swipe-deck" data-us="" class={className}>
  <div data-slot="swipe-deck-stack" bind:this={stack}>
    {#each view.cards as item (item.id)}
      <article data-slot="swipe-deck-card" data-card="" data-id={item.id} style:--swipe-deck-card-color={item.color}>
        {#if item.image}
          <img data-slot="swipe-deck-card-image" alt="" draggable="false" decoding="async" src={item.image} />
        {/if}
        {#if card}
          {@render card(item)}
        {:else}
          <h3 data-slot="swipe-deck-card-title">{item.title}</h3>
          <p data-slot="swipe-deck-card-subtitle">{item.subtitle}</p>
        {/if}
      </article>
    {/each}
    {#if view.cards.length === 0}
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
    <button type="button" data-slot="button" disabled={view.cards.length === 0} onclick={() => controller.fling(-1)}>Nope</button>
    <button type="button" data-slot="button" data-variant="ghost" disabled={!view.canUndo} onclick={() => controller.undo()}>Undo</button>
    <button type="button" data-slot="button" data-variant="solid" disabled={view.cards.length === 0} onclick={() => controller.fling(1)}>Like</button>
  </div>
</div>
