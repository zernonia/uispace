<script lang="ts">
  // Generated from registry/testimonials-grid/testimonials-grid.spec.mjs: edit the spec, then run `pnpm generate`.
  // A wall of reviews in staggered columns, each with its stars; a button brings in the rest, rising into place one by one.
  import { onMount, untrack } from 'svelte'
  import { createTestimonialsGrid, type Review } from '@uispace/core/blocks/testimonials-grid'

  let { title, subtitle, items, limit, class: className }: {
    title: string
    subtitle?: string
    items: Review[]
    limit?: number
    class?: string
  } = $props()

  const controller = createTestimonialsGrid({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    items: untrack(() => items),
    limit: untrack(() => limit),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setLimit(limit))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'testimonials-grid', controller: controller, agent: {'actions':{'showAll':'Show the rest of the reviews.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="testimonials-grid" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="block-head"><h2>{view.title}</h2><p>{view.subtitle}</p></header>
  <div data-slot="testimonials-grid-wall">
    {#each view.cards as c (c.id)}
      <figure data-slot="testimonials-grid-card" style:--i={c.index}>
        <p data-slot="testimonials-grid-stars">
          <span aria-hidden="true">{c.stars}</span>
          <span data-slot="sr-only">{c.rated}</span>
        </p>
        <blockquote><p>{c.quote}</p></blockquote>
        <figcaption>
          <span data-slot="testimonials-grid-avatar" aria-hidden="true">
            {#if c.avatar}
              <img data-slot="testimonials-grid-image" alt="" draggable="false" decoding="async" src={c.avatar} />
            {/if}
            {c.initials}
          </span>
          <span><strong>{c.name}</strong><span>{c.role}</span></span>
        </figcaption>
      </figure>
    {/each}
  </div>
  {#if view.more}
    <div data-slot="testimonials-grid-more">
      <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.showAll()}>{view.rest}</button>
    </div>
  {/if}
</section>
