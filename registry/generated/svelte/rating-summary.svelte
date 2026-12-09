<script lang="ts">
  // Generated from registry/rating-summary/rating-summary.spec.mjs: edit the spec, then run `pnpm generate`.
  // A ratings summary: the average with partly filled stars and a bar per star that grows in; choosing a bar filters the reviews by it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createRatingSummary } from '@uiverse/core/rating-summary'

  let { counts, label, onfilter }: {
    counts: number[]
    label?: string
    onfilter?: (event: { stars: number | null }) => void
  } = $props()

  const controller = createRatingSummary({
    counts: untrack(() => counts),
    label: untrack(() => label),
    onFilter: (event) => onfilter?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setCounts(counts))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="rating-summary" bind:this={root} data-visible={state.visible ? '' : undefined}>
  <div data-slot="rating-summary-score">
    <b>{state.average}</b>
    <span data-slot="rating-summary-stars" role="img" aria-label={state.aria}>
      {#each state.stars as s (s.id)}
        <i style:--fill={s.fill}></i>
      {/each}
    </span>
    <small>{state.total}</small>
  </div>
  <ul data-slot="rating-summary-bars">
    {#each state.rows as r (r.stars)}
      <li style:--i={r.i}>
        <button type="button" data-slot="rating-summary-row" aria-pressed={r.on ? 'true' : 'false'} onclick={() => controller.filter(r.stars)}>
          <span>{r.label}</span>
          <span data-slot="rating-summary-track" aria-hidden="true">
            <span data-slot="rating-summary-fill" style:--pct={r.pct}></span>
          </span>
          <span data-slot="rating-summary-count">{r.share}</span>
        </button>
      </li>
    {/each}
  </ul>
</section>
