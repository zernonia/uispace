<script lang="ts">
  // Generated from registry/marquee/marquee.spec.mjs: edit the spec, then run `pnpm generate`.
  // An endless row that drifts sideways and eases to a crawl while hovered.
  import { onMount, untrack } from 'svelte'
  import { createMarquee } from '@uispace/core/marquee'

  let { items, speed, class: className }: {
    items: string[]
    speed?: number
    class?: string
  } = $props()

  const controller = createMarquee({
    items: untrack(() => items),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'marquee', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="marquee" data-us="" bind:this={root} class={className}>
  <div data-slot="marquee-track">
    {#each view.loop as entry (entry.key)}
      <span data-slot="marquee-item" aria-hidden={entry.copy ? 'true' : undefined}>{entry.item}</span>
    {/each}
  </div>
</div>
