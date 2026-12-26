<script lang="ts">
  // Generated from registry/dashboard-revenue/dashboard-revenue.spec.mjs: edit the spec, then run `pnpm generate`.
  // A revenue panel: switch the range and the total counts to its new value while the stacked area chart and the breakdown pie morph with it.
  import { onMount, untrack } from 'svelte'
  import { createDashboardRevenue, type RevenueRange, type ChartSeries } from '@uispace/core/blocks/dashboard-revenue'
  import AreaChart from './area-chart.svelte'
  import PieChart from './pie-chart.svelte'

  let { heading, series, ranges, range, currency, onrangechange, class: className }: {
    heading: string
    series: ChartSeries[]
    ranges: RevenueRange[]
    range?: string
    currency?: string
    onrangechange?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createDashboardRevenue({
    heading: untrack(() => heading),
    series: untrack(() => series),
    ranges: untrack(() => ranges),
    range: untrack(() => range),
    currency: untrack(() => currency),
    onRangeChange: (event) => onrangechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSeries(series))
  $effect(() => controller.setRanges(ranges))
  $effect(() => controller.setRange(range))
  $effect(() => controller.setCurrency(currency))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-revenue', controller: controller, agent: {'actions':{'select':'Switch the time range: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dashboard-revenue" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="dashboard-revenue-layout">
    <div data-slot="dashboard-card" data-wide="">
      <header data-slot="dashboard-card-head">
        <div>
          <h2 data-slot="dashboard-heading">{view.heading}</h2>
          <p data-slot="dashboard-total">
            <span data-slot="sr-only">{view.final}</span>
            <b aria-hidden="true">{view.total}</b>
            <span data-slot="dashboard-delta" data-up={view.up ? '' : undefined}>
              <span aria-hidden="true">{view.delta}</span>
              <span data-slot="sr-only">{view.deltaLabel}</span>
            </span>
          </p>
        </div>
        <div data-slot="dashboard-ranges" role="group" aria-label="Range">
          {#each view.tabs as t (t.id)}
            <button type="button" data-slot="dashboard-range" aria-pressed={t.active ? 'true' : 'false'} onclick={() => controller.select(t.id)}>{t.label}</button>
          {/each}
        </div>
      </header>
      <AreaChart series={view.series} data={view.rows} stacked={true} format={{ notation: 'compact' }} />
    </div>
    <div data-slot="dashboard-card">
      <header data-slot="dashboard-card-head">
        <div>
          <h3 data-slot="dashboard-subheading">Breakdown</h3>
          <p data-slot="dashboard-note">{view.period}</p>
        </div>
      </header>
      <PieChart data={view.breakdown} format={{ style: 'currency', currency: 'USD', notation: 'compact' }} />
    </div>
  </div>
</section>
