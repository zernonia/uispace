<script lang="ts">
  // Generated from registry/choropleth-report/choropleth-report.spec.mjs: edit the spec, then run `pnpm generate`.
  // A metric by country on a choropleth, with tabs that switch the metric and the leading countries ranked beside the map.
  import { onMount, untrack } from 'svelte'
  import { createChoroplethReport, type GeoInput, type MapMetric } from '@uispace/maps/blocks/choropleth-report'
  import PillTabs from './pill-tabs.svelte'
  import ChoroplethMap from './choropleth-map.svelte'
  import BarList from './bar-list.svelte'

  let { heading, subheading, geo, metrics, metric, top, onmetricchange, class: className }: {
    heading?: string
    subheading?: string
    geo: GeoInput
    metrics: MapMetric[]
    metric?: string
    top?: number
    onmetricchange?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createChoroplethReport({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    geo: untrack(() => geo),
    metrics: untrack(() => metrics),
    metric: untrack(() => metric),
    top: untrack(() => top),
    onMetricChange: (event) => onmetricchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setGeo(geo))
  $effect(() => controller.setMetrics(metrics))
  $effect(() => controller.setMetric(metric))
  $effect(() => controller.setTop(top))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'choropleth-report', controller: controller, agent: {'actions':{'metric':'Switch the metric on the map: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="choropleth-report" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="choropleth-report-bar">
    <PillTabs items={view.tabs} value={view.metricId} onchange={($event) => controller.metric($event.item.id)} />
    <small>{view.best}</small>
  </div>
  <div data-slot="choropleth-report-grid">
    <article data-slot="block-panel" data-panel="map">
      <header data-slot="block-panel-head">
        <h3>By country</h3>
        <small data-slot="block-note">{view.countries}</small>
      </header>
      <ChoroplethMap geo={view.geo} data={view.data} label={view.label} format={view.format} tint={view.tint} />
    </article>
    <article data-slot="block-panel" data-panel="rank">
      <header data-slot="block-panel-head"><h3>Leaders</h3></header>
      <p data-slot="block-note">{view.rankTitle}</p>
      <BarList data={view.top} limit={view.topCount} valueLabel={view.label} format={view.format} />
    </article>
  </div>
</section>
