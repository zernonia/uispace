<script lang="ts">
  // Generated from registry/dashboard-overview/dashboard-overview.spec.mjs: edit the spec, then run `pnpm generate`.
  // A dashboard overview: switch the range and the stat cards, the traffic chart and the top pages all redraw.
  import { onMount, untrack } from 'svelte'
  import { createDashboardOverview, type OverviewRange } from '@uispace/core/blocks/dashboard-overview'
  import PillTabs from './pill-tabs.svelte'
  import StatCard from './stat-card.svelte'
  import AreaChart from './area-chart.svelte'
  import BarList from './bar-list.svelte'

  let { heading, subheading, ranges, range, onrangechange, class: className }: {
    heading?: string
    subheading?: string
    ranges: OverviewRange[]
    range?: string
    onrangechange?: (event: { range: string }) => void
    class?: string
  } = $props()

  const controller = createDashboardOverview({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    ranges: untrack(() => ranges),
    range: untrack(() => range),
    onRangeChange: (event) => onrangechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setRanges(ranges))
  $effect(() => controller.setRange(range))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-overview', controller: controller, agent: {'actions':{'range':'Switch the time range: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dashboard-overview" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="dashboard-overview-bar">
    <p>Overview</p>
    <PillTabs items={view.tabs} value={view.rangeId} onchange={($event) => controller.range($event.item.id)} />
  </div>
  <ul data-slot="dashboard-overview-stats">
    {#each view.stats as s (s.id)}
      <li>
        <StatCard label={s.label} value={s.value} previous={s.previous} format={s.format} points={s.points} better={s.better} period={s.period} />
      </li>
    {/each}
  </ul>
  <div data-slot="dashboard-overview-grid">
    <article data-slot="block-panel" data-panel="traffic">
      <header data-slot="block-panel-head"><h3>Traffic by source</h3></header>
      <AreaChart series={view.series} data={view.rows} />
    </article>
    <article data-slot="block-panel" data-panel="pages">
      <header data-slot="block-panel-head"><h3>Top pages</h3></header>
      <BarList valueLabel="Views" data={view.pages} />
    </article>
  </div>
</section>
