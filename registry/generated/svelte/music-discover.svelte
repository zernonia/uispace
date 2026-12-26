<script lang="ts">
  // Generated from registry/music-discover/music-discover.spec.mjs: edit the spec, then run `pnpm generate`.
  // Discover music: swipe albums right to keep them, left to skip; kept ones pile up in a list you can pin.
  import { onMount, untrack } from 'svelte'
  import { createMusicDiscover, type SwipeDeckItem } from '@uispace/core/blocks/music-discover'
  import SwipeDeck from './swipe-deck.svelte'
  import PinList from './pin-list.svelte'

  let { heading, subheading, albums, onkeep, class: className }: {
    heading?: string
    subheading?: string
    albums: SwipeDeckItem[]
    onkeep?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createMusicDiscover({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    albums: untrack(() => albums),
    onKeep: (event) => onkeep?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setAlbums(albums))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'music-discover', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="music-discover" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="music-discover-grid">
    <div data-slot="music-discover-deck">
      <SwipeDeck items={view.albums} onswipe={($event) => controller.swipe($event.item, $event.dir)} />
      <p data-slot="block-note" aria-live="polite">{view.tally}</p>
    </div>
    <article data-slot="block-panel" data-panel="kept">
      <header data-slot="block-panel-head"><h3>Kept</h3></header>
      {#if view.empty}
        <p data-slot="block-note">Swipe right on something you like.</p>
      {:else}
        <PinList items={view.kept} />
      {/if}
    </article>
  </div>
</section>
