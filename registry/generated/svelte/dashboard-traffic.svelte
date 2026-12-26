<script lang="ts">
  // Generated from registry/dashboard-traffic/dashboard-traffic.spec.mjs: edit the spec, then run `pnpm generate`.
  // A traffic panel: visitors by day as stacked columns, beside a ranked list with tabs for pages, sources and countries whose bars ease to each list.
  import { onMount, untrack } from 'svelte'
  import { createDashboardTraffic, type TrafficList, type ChartSeries, type ChartRow } from '@uispace/core/blocks/dashboard-traffic'
  import ColumnChart from './column-chart.svelte'
  import BarList from './bar-list.svelte'

  let { heading, subtitle, series, days, lists, class: className }: {
    heading: string
    subtitle?: string
    series: ChartSeries[]
    days: ChartRow[]
    lists: TrafficList[]
    class?: string
  } = $props()

  const controller = createDashboardTraffic({
    heading: untrack(() => heading),
    subtitle: untrack(() => subtitle),
    series: untrack(() => series),
    days: untrack(() => days),
    lists: untrack(() => lists),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setSeries(series))
  $effect(() => controller.setDays(days))
  $effect(() => controller.setLists(lists))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-traffic', controller: controller, agent: {'actions':{'select':'Switch the ranked list: pass the tab id (pages, sources or countries).'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dashboard-traffic" data-block="" data-us="" bind:this={root} class={className}>
  <div data-slot="dashboard-traffic-layout">
    <div data-slot="dashboard-card">
      <header data-slot="dashboard-card-head">
        <div>
          <h2 data-slot="dashboard-heading">{view.heading}</h2>
          <p data-slot="dashboard-total">
            <b>{view.visitors}</b>
            <span data-slot="dashboard-note">{view.subtitle}</span>
          </p>
        </div>
      </header>
      <ColumnChart series={view.series} data={view.days} stacked={true} format={{ notation: 'compact' }} />
    </div>
    <div data-slot="dashboard-card">
      <div data-slot="dashboard-tabs" role="tablist" aria-label="Top lists">
        {#each view.tabs as t (t.id)}
          <button type="button" role="tab" data-slot="dashboard-tab" data-id={t.id} aria-selected={t.active ? 'true' : 'false'} tabindex={t.active ? 0 : -1} onclick={() => controller.select(t.id)}>{t.label}</button>
        {/each}
      </div>
      <div data-slot="dashboard-tab-panel" role="tabpanel" aria-label={view.listLabel}>
        <BarList data={view.items} limit={6} valueLabel={'visitors'} />
      </div>
    </div>
  </div>
</section>
