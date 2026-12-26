<script lang="ts">
  // Generated from registry/tile-map/tile-map.spec.mjs: edit the spec, then run `pnpm generate`.
  // A real street map you can drag, pinch and turn (MapLibre on CARTO basemaps, light or dark with the page) with markers on it: choosing one flies to it and opens its card, and the buttons zoom, point north again and fit every marker in view.
  import { onMount, untrack } from 'svelte'
  import { createTileMap, type MapMarker, type LngLat, type MapInstance } from '@uispace/maps/tile-map'

  let { markers, center, zoom, selected, mapStyle, onselect, onviewportchange, onmapload, class: className }: {
    markers?: MapMarker[]
    center?: LngLat
    zoom?: number
    selected?: string
    mapStyle?: string
    onselect?: (event: { id: string }) => void
    onviewportchange?: (event: { center: LngLat; zoom: number; bearing: number }) => void
    onmapload?: (event: { map: MapInstance }) => void
    class?: string
  } = $props()

  const controller = createTileMap({
    markers: untrack(() => markers),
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

  $effect(() => controller.setMarkers(markers))
  $effect(() => controller.setCenter(center))
  $effect(() => controller.setZoom(zoom))
  $effect(() => controller.setSelected(selected))
  $effect(() => controller.setMapStyle(mapStyle))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'tile-map', controller: controller, agent: {'actions':{'select':'Open one place: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','north':'Point the map north again.','fitAll':'Fit every place in view.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="tile-map" role="group" data-us="" bind:this={root} aria-label={view.summary} data-ready={view.ready ? '' : undefined} class={className}>
  <div data-slot="tile-map-canvas"></div>
  <div data-slot="tile-map-controls">
    <button type="button" aria-label="Zoom in" disabled={view.zoomedIn} onclick={() => controller.zoomIn()}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
    </button>
    <button type="button" aria-label="Zoom out" disabled={view.zoomedOut} onclick={() => controller.zoomOut()}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M5 12h14"></path></svg>
    </button>
    <button type="button" data-slot="tile-map-compass" aria-label="Point north" data-rotated={view.rotated ? '' : undefined} onclick={() => controller.north()} style:--bearing={view.bearing}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
        <path d="M12 3 16 12H8Z"></path>
        <path d="M8 12h8l-4 9Z"></path>
      </svg>
    </button>
    <button type="button" aria-label="Show all places" onclick={() => controller.fitAll()}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
        <path d="M3 8V3h5"></path>
        <path d="M21 8V3h-5"></path>
        <path d="M3 16v5h5"></path>
        <path d="M21 16v5h-5"></path>
      </svg>
    </button>
  </div>
  {#if view.card}
    <div data-slot="tile-map-card" role="group" aria-label={view.card?.label ?? ''} data-below={view.card?.below ? '' : undefined} style:--x={view.card?.x ?? '0px'} style:--y={view.card?.y ?? '0px'}>
      <b>{view.card?.label ?? ''}</b>
      {#if view.card?.detail}
        <small>{view.card?.detail ?? ''}</small>
      {/if}
      <button type="button" data-slot="tile-map-close" aria-label="Close" onclick={() => controller.select('')}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
      </button>
    </div>
  {/if}
  {#if view.attribution}
    <small data-slot="tile-map-attribution">{view.attribution}</small>
  {/if}
</div>
