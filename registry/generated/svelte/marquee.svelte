<script lang="ts">
  // Generated from registry/marquee/marquee.spec.mjs: edit the spec, then run `pnpm generate`.
  // An endless row that drifts sideways and eases to a crawl while hovered.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createMarquee } from '@uiverse/core/marquee'

  let { items, speed }: {
    items: string[]
    speed?: number
  } = $props()

  const controller = createMarquee({
    items: untrack(() => items),
    speed: untrack(() => speed),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="marquee" bind:this={root}>
  <div data-slot="marquee-track">
    {#each state.loop as entry (entry.key)}
      <span data-slot="marquee-item" aria-hidden={entry.copy ? 'true' : undefined}>{entry.item}</span>
    {/each}
  </div>
</div>
