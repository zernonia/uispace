<script lang="ts">
  // Generated from registry/geojson-map/geojson-map.spec.mjs: edit the spec, then run `pnpm generate`.
  // Your own shapes on a street map: areas, lines and points from GeoJSON, coloured by kind, with a legend that shows or hides each kind. Pointing at a shape names it; clicking one fits the map to it and opens its card.
  import { onMount, untrack } from 'svelte'
  import { createGeojsonMap, type MapFeatureCollection, type MapKind, type LngLat, type MapInstance } from '@uispace/maps/geojson-map'

  let { data, kinds, center, zoom, selected, mapStyle, onselect, onviewportchange, onmapload, class: className }: {
    data: MapFeatureCollection
    kinds?: MapKind[]
    center?: LngLat
    zoom?: number
    selected?: string
    mapStyle?: string
    onselect?: (event: { id: string }) => void
    onviewportchange?: (event: { center: LngLat; zoom: number; bearing: number }) => void
    onmapload?: (event: { map: MapInstance }) => void
    class?: string
  } = $props()

  const controller = createGeojsonMap({
    data: untrack(() => data),
    kinds: untrack(() => kinds),
    center: untrack(() => center),
    zoom: untrack(() => zoom),
    selected: untrack(() => selected),
    mapStyle: untrack(() => mapStyle),
    onSelect: (event) => onselect?.(event),
    onViewportChange: (event) => onviewportchange?.(event),
    onMapLoad: (event) => onmapload?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setKinds(kinds))
  $effect(() => controller.setCenter(center))
  $effect(() => controller.setZoom(zoom))
  $effect(() => controller.setSelected(selected))
  $effect(() => controller.setMapStyle(mapStyle))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'geojson-map', controller: controller, agent: {'actions':{'select':'Open one feature: pass its id.','toggle':'Hide or show one kind of feature: pass the kind as in the legend.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitAll':'Fit every feature in view.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="geojson-map" role="group" data-us="" bind:this={root} aria-label={view.summary} data-ready={view.ready ? '' : undefined} class={className}>
  <div data-slot="geojson-map-canvas"></div>
  <div data-slot="geojson-map-legend" role="group" aria-label="Show or hide">
    {#each view.legend as k (k.id)}
      <button type="button" aria-pressed={k.shown ? 'true' : 'false'} onclick={() => controller.toggle(k.id)} style:--c={k.color}>
        <i aria-hidden="true"></i>
        <span aria-hidden="true">{k.label}</span>
        <small aria-hidden="true">{k.count}</small>
        <span data-slot="sr-only">{k.name}</span>
      </button>
    {/each}
  </div>
  <div data-slot="geojson-map-controls">
    <button type="button" aria-label="Zoom in" onclick={() => controller.zoomIn()}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
    </button>
    <button type="button" aria-label="Zoom out" onclick={() => controller.zoomOut()}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M5 12h14"></path></svg>
    </button>
    <button type="button" aria-label="Show all" onclick={() => controller.fitAll()}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
        <path d="M3 8V3h5"></path>
        <path d="M21 8V3h-5"></path>
        <path d="M3 16v5h5"></path>
        <path d="M21 16v5h-5"></path>
      </svg>
    </button>
  </div>
  {#if view.tip}
    <div data-slot="geojson-map-tip" aria-hidden="true" style:--x={view.tip?.x ?? '0px'} style:--y={view.tip?.y ?? '0px'}>
      <b>{view.tip?.label ?? ''}</b>
      <small>{view.tip?.kind ?? ''}</small>
    </div>
  {/if}
  {#if view.card}
    <div data-slot="geojson-map-card" role="group" aria-label={view.card?.label ?? ''} data-below={view.card?.below ? '' : undefined} style:--x={view.card?.x ?? '0px'} style:--y={view.card?.y ?? '0px'}>
      <small>{view.card?.kind ?? ''}</small>
      <b>{view.card?.label ?? ''}</b>
      {#if view.card?.detail}
        <p>{view.card?.detail ?? ''}</p>
      {/if}
      <button type="button" data-slot="geojson-map-close" aria-label="Close" onclick={() => controller.select('')}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
      </button>
    </div>
  {/if}
  {#if view.attribution}
    <small data-slot="geojson-map-attribution">{view.attribution}</small>
  {/if}
</div>
