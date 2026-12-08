<script lang="ts">
  // Generated from registry/dashboard-revenue/dashboard-revenue.spec.mjs: edit the spec, then run `pnpm generate`.
  // A revenue panel: switch the range and the total counts to its new value while the stacked area chart and the breakdown pie morph with it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createDashboardRevenue, type RevenueRange, type ChartSeries } from '@uiverse/core/blocks/dashboard-revenue'
  import AreaChart from './area-chart.svelte'
  import PieChart from './pie-chart.svelte'

  let { heading, series, ranges, range, currency, onrangechange }: {
    heading: string
    series: ChartSeries[]
    ranges: RevenueRange[]
    range?: string
    currency?: string
    onrangechange?: (event: { id: string }) => void
  } = $props()

  const controller = createDashboardRevenue({
    heading: untrack(() => heading),
    series: untrack(() => series),
    ranges: untrack(() => ranges),
    range: untrack(() => range),
    currency: untrack(() => currency),
    onRangeChange: (event) => onrangechange?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSeries(series))
  $effect(() => controller.setRanges(ranges))
  $effect(() => controller.setRange(range))
  $effect(() => controller.setCurrency(currency))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dashboard-revenue" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <div data-slot="dashboard-revenue-layout">
    <div data-slot="dashboard-card" data-wide>
      <header data-slot="dashboard-card-head">
        <div>
          <h2 data-slot="dashboard-heading">{state.heading}</h2>
          <p data-slot="dashboard-total">
            <span data-slot="sr-only">{state.final}</span>
            <b aria-hidden="true">{state.total}</b>
            <span data-slot="dashboard-delta" data-up={state.up ? '' : undefined}>
              <span aria-hidden="true">{state.delta}</span>
              <span data-slot="sr-only">{state.deltaLabel}</span>
            </span>
          </p>
        </div>
        <div data-slot="dashboard-ranges" role="group" aria-label="Range">
          {#each state.tabs as t (t.id)}
            <button type="button" data-slot="dashboard-range" aria-pressed={t.active ? 'true' : 'false'} onclick={() => controller.select(t.id)}>{t.label}</button>
          {/each}
        </div>
      </header>
      <AreaChart series={state.series} data={state.rows} stacked={true} format={{ notation: 'compact' }} />
    </div>
    <div data-slot="dashboard-card">
      <header data-slot="dashboard-card-head">
        <div>
          <h3 data-slot="dashboard-subheading">Breakdown</h3>
          <p data-slot="dashboard-note">{state.period}</p>
        </div>
      </header>
      <PieChart data={state.breakdown} format={{ style: 'currency', currency: 'USD', notation: 'compact' }} />
    </div>
  </div>
</section>
