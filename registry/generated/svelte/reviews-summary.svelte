<script lang="ts">
  // Generated from registry/reviews-summary/reviews-summary.spec.mjs: edit the spec, then run `pnpm generate`.
  // Product reviews: the average and a bar per star count that grow in and filter the reviews when chosen, each review with a Helpful count.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createReviewsSummary, type Review } from '@uiverse/core/blocks/reviews-summary'

  let { heading, reviews, onhelpful }: {
    heading?: string
    reviews: Review[]
    onhelpful?: (event: { id: string }) => void
  } = $props()

  const controller = createReviewsSummary({
    heading: untrack(() => heading),
    reviews: untrack(() => reviews),
    onHelpful: (event) => onhelpful?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setReviews(reviews))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="reviews-summary" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <aside data-slot="reviews-summary-side">
    <h2>{state.heading}</h2>
    <p data-slot="reviews-summary-avg">
      <b>{state.avg}</b>
      <span data-slot="reviews-summary-stars" role="img" aria-label={state.starsLabel} style:--fill={state.fill}></span>
      <small>{state.total}</small>
    </p>
    <ul data-slot="reviews-summary-bars">
      {#each state.bars as b (b.id)}
        <li>
          <button type="button" aria-pressed={b.on ? 'true' : 'false'} aria-label={b.label} onclick={() => controller.filter(b.s)} style:--pct={b.pct} style:--i={b.i}>
            <span>{b.s} ★</span>
            <i aria-hidden="true"></i>
            <small>{b.n}</small>
          </button>
        </li>
      {/each}
    </ul>
  </aside>
  <ul data-slot="reviews-summary-list" aria-live="polite">
    {#each state.reviews as r (r.id)}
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
