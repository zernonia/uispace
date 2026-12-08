<script lang="ts">
  // Generated from registry/dashboard-kpis/dashboard-kpis.spec.mjs: edit the spec, then run `pnpm generate`.
  // A row of metric cards for a dashboard: numbers count up as it appears, each with its change and a sparkline of the trend.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createDashboardKpis, type Kpi } from '@uiverse/core/blocks/dashboard-kpis'
  import Sparkline from './sparkline.svelte'

  let { heading, items }: {
    heading?: string
    items: Kpi[]
  } = $props()

  const controller = createDashboardKpis({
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

<section data-slot="dashboard-kpis" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  {#if state.heading}
    <h2 data-slot="dashboard-heading">{state.heading}</h2>
  {/if}
  <ul data-slot="dashboard-kpis-list">
    {#each state.items as k (k.id)}
      <li data-slot="dashboard-kpis-card" style:--i={k.index}>
        <p data-slot="dashboard-kpis-label">{k.label}</p>
        <p data-slot="dashboard-kpis-value">
          <span data-slot="sr-only">{k.final}</span>
          <span aria-hidden="true">{k.text}</span>
        </p>
        <div data-slot="dashboard-kpis-foot">
          <p data-slot="dashboard-delta" data-up={k.good ? '' : undefined}>
            <span aria-hidden="true">{k.delta}</span>
            <span data-slot="sr-only">{k.deltaLabel}</span>
          </p>
          <Sparkline data={k.trend} label={k.label} tone={k.tone} />
        </div>
        {#if k.hint}
          <p data-slot="dashboard-kpis-hint">{k.hint}</p>
        {/if}
      </li>
    {/each}
  </ul>
</section>
