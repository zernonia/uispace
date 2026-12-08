<script lang="ts">
  // Generated from registry/stats-cards/stats-cards.spec.mjs: edit the spec, then run `pnpm generate`.
  // Stat cards whose numbers count up as they come into view, with a sparkline that draws itself and the change in a coloured pill.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createStatsCards, type StatCard } from '@uiverse/core/blocks/stats-cards'

  let { heading, items }: {
    heading?: string
    items: StatCard[]
  } = $props()

  const controller = createStatsCards({
    heading: untrack(() => heading),
    items: untrack(() => items),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setItems(items))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="stats-cards" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  {#if state.heading}
    <header data-slot="block-head"><h2>{state.heading}</h2></header>
  {/if}
  <ul data-slot="stats-cards-list">
    {#each state.items as c (c.id)}
      <li data-slot="stats-cards-card" style:--i={c.index}>
        <p data-slot="stats-cards-label">{c.label}</p>
        <p data-slot="stats-cards-value">
          <span data-slot="sr-only">{c.final}</span>
          <span aria-hidden="true">{c.text}</span>
        </p>
        <p data-slot="stats-cards-delta" data-up={c.up ? '' : undefined}>
          <span aria-hidden="true">{c.delta}</span>
          <span data-slot="sr-only">{c.deltaLabel}</span>
        </p>
        <svg data-slot="stats-cards-spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
          <path data-slot="stats-cards-area" d={c.area}></path>
          <path data-slot="stats-cards-line" d={c.path}></path>
        </svg>
      </li>
    {/each}
  </ul>
</section>
