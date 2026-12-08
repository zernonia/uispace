<script lang="ts">
  // Generated from registry/dashboard-traffic/dashboard-traffic.spec.mjs: edit the spec, then run `pnpm generate`.
  // A traffic panel: visitors by day as stacked columns, beside a ranked list with tabs for pages, sources and countries whose bars ease to each list.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createDashboardTraffic, type TrafficList, type ChartSeries, type ChartRow } from '@uiverse/core/blocks/dashboard-traffic'
  import ColumnChart from './column-chart.svelte'
  import BarList from './bar-list.svelte'

  let { heading, subtitle, series, days, lists }: {
    heading: string
    subtitle?: string
    series: ChartSeries[]
    days: ChartRow[]
    lists: TrafficList[]
  } = $props()

  const controller = createDashboardTraffic({
    heading: untrack(() => heading),
    subtitle: untrack(() => subtitle),
    series: untrack(() => series),
    days: untrack(() => days),
    lists: untrack(() => lists),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setSeries(series))
  $effect(() => controller.setDays(days))
  $effect(() => controller.setLists(lists))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dashboard-traffic" data-block bind:this={root}>
  <div data-slot="dashboard-traffic-layout">
    <div data-slot="dashboard-card">
      <header data-slot="dashboard-card-head">
        <div>
          <h2 data-slot="dashboard-heading">{state.heading}</h2>
          <p data-slot="dashboard-total">
            <b>{state.visitors}</b>
            <span data-slot="dashboard-note">{state.subtitle}</span>
          </p>
        </div>
      </header>
      <ColumnChart series={state.series} data={state.days} stacked={true} format={{ notation: 'compact' }} />
    </div>
    <div data-slot="dashboard-card">
      <div data-slot="dashboard-tabs" role="tablist" aria-label="Top lists">
        {#each state.tabs as t (t.id)}
          <button type="button" role="tab" data-slot="dashboard-tab" data-id={t.id} aria-selected={t.active ? 'true' : 'false'} tabindex={t.active ? 0 : -1} onclick={() => controller.select(t.id)}>{t.label}</button>
        {/each}
      </div>
      <div data-slot="dashboard-tab-panel" role="tabpanel" aria-label={state.listLabel}>
        <BarList data={state.items} limit={6} valueLabel={'visitors'} />
      </div>
    </div>
  </div>
</section>
