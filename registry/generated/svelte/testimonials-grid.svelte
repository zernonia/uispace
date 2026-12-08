<script lang="ts">
  // Generated from registry/testimonials-grid/testimonials-grid.spec.mjs: edit the spec, then run `pnpm generate`.
  // A wall of reviews in staggered columns, each with its stars; a button brings in the rest, rising into place one by one.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTestimonialsGrid, type Review } from '@uiverse/core/blocks/testimonials-grid'

  let { title, subtitle, items, limit }: {
    title: string
    subtitle?: string
    items: Review[]
    limit?: number
  } = $props()

  const controller = createTestimonialsGrid({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    items: untrack(() => items),
    limit: untrack(() => limit),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setLimit(limit))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="testimonials-grid" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
  <div data-slot="testimonials-grid-wall">
    {#each state.cards as c (c.id)}
      <figure data-slot="testimonials-grid-card" style:--i={c.index}>
        <p data-slot="testimonials-grid-stars">
          <span aria-hidden="true">{c.stars}</span>
          <span data-slot="sr-only">{c.rated}</span>
        </p>
        <blockquote><p>{c.quote}</p></blockquote>
        <figcaption>
          <span data-slot="testimonials-grid-avatar" aria-hidden="true">{c.initials}</span>
          <span><strong>{c.name}</strong><span>{c.role}</span></span>
        </figcaption>
      </figure>
    {/each}
  </div>
  {#if state.more}
    <div data-slot="testimonials-grid-more">
      <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.showAll()}>{state.rest}</button>
    </div>
  {/if}
</section>
