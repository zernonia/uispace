<script lang="ts">
  // Generated from registry/analytics-map/analytics-map.spec.mjs: edit the spec, then run `pnpm generate`.
  // Live visitors on a dot map of the world, with headline figures, the top countries and the split by device; while live, a visitor arrives every few seconds and lights up where they are.
  import { onMount, untrack } from 'svelte'
  import { createAnalyticsMap, type MapPoint, type GeoInput, type BarListItem, type DonutDatum, type VisitorFigure } from '@uispace/maps/blocks/analytics-map'
  import StatCard from './stat-card.svelte'
  import DotMap from './dot-map.svelte'
  import BarList from './bar-list.svelte'
  import DonutChart from './donut-chart.svelte'

  let { heading, subheading, geo, visitors, countries, devices, figures, live, onvisit, class: className }: {
    heading?: string
    subheading?: string
    geo: GeoInput
    visitors: MapPoint[]
    countries?: BarListItem[]
    devices?: DonutDatum[]
    figures?: VisitorFigure[]
    live?: boolean
    onvisit?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createAnalyticsMap({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    geo: untrack(() => geo),
    visitors: untrack(() => visitors),
    countries: untrack(() => countries),
    devices: untrack(() => devices),
    figures: untrack(() => figures),
    live: untrack(() => live),
    onVisit: (event) => onvisit?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setGeo(geo))
  $effect(() => controller.setVisitors(visitors))
  $effect(() => controller.setCountries(countries))
  $effect(() => controller.setDevices(devices))
  $effect(() => controller.setFigures(figures))
  $effect(() => controller.setLive(live))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'analytics-map', controller: controller, agent: {'actions':{'visit':'Add one more visitor to the map (a demo of live traffic).'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="analytics-map" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <ul data-slot="analytics-map-figures">
    {#each view.figures as f (f.id)}
      <li>
        <StatCard period="yesterday" label={f.label} value={f.value} previous={f.previous} points={f.points} />
      </li>
    {/each}
  </ul>
  <div data-slot="analytics-map-grid">
    <article data-slot="block-panel" data-panel="map">
      <header data-slot="block-panel-head">
        <h3>Visitors right now</h3>
        <span data-slot="analytics-map-live" data-on={view.live ? '' : undefined}><i aria-hidden="true"></i>{view.liveLabel}</span>
      </header>
      <DotMap label="Online" geo={view.geo} points={view.points} />
    </article>
    <div data-slot="analytics-map-side">
      <article data-slot="block-panel" data-panel="countries">
        <header data-slot="block-panel-head"><h3>Top countries</h3></header>
        <BarList valueLabel="Visitors" data={view.countries} limit={6} />
      </article>
      <article data-slot="block-panel" data-panel="devices">
        <header data-slot="block-panel-head"><h3>Devices</h3></header>
        <DonutChart label="Sessions" data={view.devices} />
      </article>
    </div>
  </div>
</section>
