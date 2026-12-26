<script lang="ts">
  // Generated from registry/product-reviews/product-reviews.spec.mjs: edit the spec, then run `pnpm generate`.
  // Product reviews: the rating summary (pick a row of stars to filter) beside the reviews.
  import { onMount, untrack } from 'svelte'
  import { createProductReviews, type ReviewItem } from '@uispace/core/blocks/product-reviews'
  import RatingSummary from './rating-summary.svelte'

  let { heading, subheading, reviews, onfilter, class: className }: {
    heading?: string
    subheading?: string
    reviews: ReviewItem[]
    onfilter?: (event: { stars: number | null }) => void
    class?: string
  } = $props()

  const controller = createProductReviews({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    reviews: untrack(() => reviews),
    onFilter: (event) => onfilter?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setReviews(reviews))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'product-reviews', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5); null shows every review.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="product-reviews" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="product-reviews-grid">
    <RatingSummary counts={view.counts} onfilter={($event) => controller.filter($event.stars)} />
    <div data-slot="product-reviews-list">
      <p data-slot="block-note" aria-live="polite">{view.filterText}</p>
      <ul>
        {#each view.shown as r (r.id)}
          <li data-slot="product-reviews-item">
            <header>
              <span data-slot="social-post-avatar" aria-hidden="true">
                {#if r.avatar}
                  <img alt="" decoding="async" src={r.avatar} />
                {/if}
                {r.initials}
              </span>
              <div><b>{r.name}</b><small>{r.date}</small></div>
              <span data-slot="product-reviews-stars" role="img" aria-label={r.starsLabel}>{r.stars}</span>
            </header>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </li>
        {/each}
      </ul>
      {#if view.empty}
        <p data-slot="block-note">No reviews with that rating yet.</p>
      {/if}
    </div>
  </div>
</section>
