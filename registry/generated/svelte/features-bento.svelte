<script lang="ts">
  // Generated from registry/features-bento/features-bento.spec.mjs: edit the spec, then run `pnpm generate`.
  // A bento grid of feature tiles in different sizes that rise in one after another as the section comes into view.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFeaturesBento, type BentoTile } from '@uiverse/core/blocks/features-bento'

  let { title, subtitle, items }: {
    title: string
    subtitle?: string
    items: BentoTile[]
  } = $props()

  const controller = createFeaturesBento({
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

<section data-slot="features-bento" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
  <div data-slot="features-bento-grid">
    {#each state.items as t (t.id)}
      <article data-slot="features-bento-tile" data-size={t.size} style:--i={t.index}>
        {#if t.stat}
          <strong data-slot="features-bento-stat">{t.stat}</strong>
        {/if}
        <h3>{t.title}</h3>
        <p>{t.text}</p>
      </article>
    {/each}
  </div>
</section>
