<script lang="ts">
  // Generated from registry/logistics-network/logistics-network.spec.mjs: edit the spec, then run `pnpm generate`.
  // Freight between a country’s hubs on a flow map, each lane as thick as its volume, with the network’s figures and its busiest lanes in a sidebar.
  import { onMount, untrack } from 'svelte'
  import { createLogisticsNetwork, type MapPoint, type MapFlow, type GeoInput, type NetworkFigure } from '@uispace/maps/blocks/logistics-network'
  import FlowMap from './flow-map.svelte'
  import BarList from './bar-list.svelte'

  let { heading, subheading, geo, hubs, lanes, figures, unit, class: className }: {
    heading?: string
    subheading?: string
    geo: GeoInput
    hubs: MapPoint[]
    lanes: MapFlow[]
    figures?: NetworkFigure[]
    unit?: string
    class?: string
  } = $props()

  const controller = createLogisticsNetwork({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    geo: untrack(() => geo),
    hubs: untrack(() => hubs),
    lanes: untrack(() => lanes),
    figures: untrack(() => figures),
    unit: untrack(() => unit),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setGeo(geo))
  $effect(() => controller.setHubs(hubs))
  $effect(() => controller.setLanes(lanes))
  $effect(() => controller.setFigures(figures))
  $effect(() => controller.setUnit(unit))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'logistics-network', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="logistics-network" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="logistics-network-grid">
    <article data-slot="block-panel" data-panel="map">
      <header data-slot="block-panel-head"><h3>Lanes this week</h3></header>
      <FlowMap projection="mercator" geo={view.geo} points={view.hubs} flows={view.lanes} label={view.unit} />
    </article>
    <aside data-slot="logistics-network-side" aria-label="Network figures">
      <dl data-slot="block-figures" data-cards="">
        {#each view.figures as f (f.id)}
          <div>
            <dt>{f.label}</dt>
            <dd>
              {f.value}
              {#if f.note}
                <small>{f.note}</small>
              {/if}
            </dd>
          </div>
        {/each}
      </dl>
      <article data-slot="block-panel" data-panel="lanes">
        <header data-slot="block-panel-head"><h3>Busiest lanes</h3></header>
        <BarList data={view.busiest} valueLabel={view.unit} limit={6} />
      </article>
    </aside>
  </div>
</section>
