<script lang="ts">
  // Generated from registry/spotlight/spotlight.spec.mjs: edit the spec, then run `pnpm generate`.
  // A grid of cards a soft light follows across, lighting borders and surfaces as it passes.
  import { onMount, untrack } from 'svelte'
  import { createSpotlight, type SpotlightItem } from '@uispace/core/spotlight'

  let { items, class: className }: {
    items: SpotlightItem[]
    class?: string
  } = $props()

  const controller = createSpotlight({
    items: untrack(() => items),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'spotlight', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="spotlight" data-us="" bind:this={root} class={className}>
  {#each view.items as item (item.id)}
    <article data-slot="spotlight-card">
      {#if item.icon}
        <span data-slot="spotlight-icon" aria-hidden="true" data-hue={item.hue === undefined ? undefined : ''} style:--hue={item.hue ?? 0}>{item.icon ?? ''}</span>
      {/if}
      <h3 data-slot="spotlight-title">{item.title}</h3>
      {#if item.body}
        <p data-slot="spotlight-body">{item.body}</p>
      {/if}
    </article>
  {/each}
</div>
