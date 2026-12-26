<script lang="ts">
  // Generated from registry/reviews-summary/reviews-summary.spec.mjs: edit the spec, then run `pnpm generate`.
  // Product reviews: the average and a bar per star count that grow in and filter the reviews when chosen, each review with a Helpful count.
  import { onMount, untrack } from 'svelte'
  import { createReviewsSummary, type Review } from '@uispace/core/blocks/reviews-summary'

  let { heading, reviews, onhelpful, class: className }: {
    heading?: string
    reviews: Review[]
    onhelpful?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createReviewsSummary({
    heading: untrack(() => heading),
    reviews: untrack(() => reviews),
    onHelpful: (event) => onhelpful?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setReviews(reviews))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'reviews-summary', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5). The same number again shows every review.','helpful':'Mark a review helpful: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="reviews-summary" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <aside data-slot="reviews-summary-side">
    <h2>{view.heading}</h2>
    <p data-slot="reviews-summary-avg">
      <b>{view.avg}</b>
      <span data-slot="reviews-summary-stars" role="img" aria-label={view.starsLabel} style:--fill={view.fill}></span>
      <small>{view.total}</small>
    </p>
    <ul data-slot="reviews-summary-bars">
      {#each view.bars as b (b.id)}
        <li>
          <button type="button" aria-pressed={b.on ? 'true' : 'false'} onclick={() => controller.filter(b.s)} style:--pct={b.pct} style:--i={b.i}>
            <span aria-hidden="true">{b.s} ★</span>
            <i aria-hidden="true"></i>
            <small aria-hidden="true">{b.n}</small>
            <span data-slot="sr-only">{b.label}</span>
          </button>
        </li>
      {/each}
    </ul>
  </aside>
  <ul data-slot="reviews-summary-list" aria-live="polite">
    {#each view.reviews as r (r.id)}
      <li data-slot="reviews-summary-review" style:--i={r.i}>
        <p data-slot="reviews-summary-head">
          <span data-slot="reviews-summary-stars" role="img" aria-label={r.starsLabel} style:--fill={r.stars}></span>
          <b>{r.title}</b>
        </p>
        <p>{r.text}</p>
        <p data-slot="reviews-summary-meta">
          <span>
            {r.author}
             · 
            {r.date}
            {#if r.verified}
              <em>Verified</em>
            {/if}
          </span>
          <button type="button" aria-pressed={r.helped ? 'true' : 'false'} onclick={() => controller.helpful(r.id)}>{r.count}</button>
        </p>
      </li>
    {/each}
  </ul>
</section>
