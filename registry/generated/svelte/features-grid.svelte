<script lang="ts">
  // Generated from registry/features-grid/features-grid.spec.mjs: edit the spec, then run `pnpm generate`.
  // A grid of feature cards with icons; a soft light follows the pointer across them, lighting each border as it passes.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFeaturesGrid, type Feature } from '@uiverse/core/blocks/features-grid'

  let { title, subtitle, items }: {
    title: string
    subtitle?: string
    items: Feature[]
  } = $props()

  const controller = createFeaturesGrid({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    items: untrack(() => items),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setItems(items))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="features-grid" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
  <ul data-slot="features-grid-list">
    {#each state.items as f (f.id)}
      <li data-slot="features-grid-card" style:--i={f.index}>
        <span data-slot="features-grid-icon" aria-hidden="true">{f.icon}</span>
        <h3>{f.title}</h3>
        <p>{f.text}</p>
      </li>
    {/each}
  </ul>
</section>
