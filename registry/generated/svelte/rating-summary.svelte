<script lang="ts">
  // Generated from registry/rating-summary/rating-summary.spec.mjs: edit the spec, then run `pnpm generate`.
  // A ratings summary: the average with partly filled stars and a bar per star that grows in; choosing a bar filters the reviews by it.
  import { onMount, untrack } from 'svelte'
  import { createRatingSummary } from '@uispace/core/rating-summary'

  let { counts, label, onfilter, class: className }: {
    counts: number[]
    label?: string
    onfilter?: (event: { stars: number | null }) => void
    class?: string
  } = $props()

  const controller = createRatingSummary({
    counts: untrack(() => counts),
    label: untrack(() => label),
    onFilter: (event) => onfilter?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setCounts(counts))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'rating-summary', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5). The same number again shows every review.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="rating-summary" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="rating-summary-score">
    <b>{view.average}</b>
    <span data-slot="rating-summary-stars" role="img" aria-label={view.aria}>
      {#each view.stars as s (s.id)}
        <i style:--fill={s.fill}></i>
      {/each}
    </span>
    <small>{view.total}</small>
  </div>
  <ul data-slot="rating-summary-bars">
    {#each view.rows as r (r.stars)}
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
